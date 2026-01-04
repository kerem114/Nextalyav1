<?php
require_once '../config.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path_parts = explode('/', trim($path, '/'));

// Basic routing
switch ($method) {
    case 'GET':
        if (isset($path_parts[2]) && is_numeric($path_parts[2])) {
            getPost($path_parts[2]);
        } else {
            getPosts();
        }
        break;
    
    case 'POST':
        createPost();
        break;
    
    case 'PUT':
        if (isset($path_parts[2]) && is_numeric($path_parts[2])) {
            updatePost($path_parts[2]);
        }
        break;
    
    case 'DELETE':
        if (isset($path_parts[2]) && is_numeric($path_parts[2])) {
            deletePost($path_parts[2]);
        }
        break;
    
    default:
        json_response(['error' => 'Method not allowed'], 405);
}

function getPosts() {
    global $pdo;
    
    $page = intval($_GET['page'] ?? 1);
    $limit = intval($_GET['limit'] ?? 20);
    $category = $_GET['category'] ?? '';
    $user_id = $_GET['user_id'] ?? '';
    $type = $_GET['type'] ?? '';
    
    $offset = ($page - 1) * $limit;
    
    $where_conditions = ['p.is_active = 1'];
    $params = [];
    
    if (!empty($category)) {
        $where_conditions[] = 'c.slug = ?';
        $params[] = $category;
    }
    
    if (!empty($user_id)) {
        $where_conditions[] = 'p.user_id = ?';
        $params[] = $user_id;
    }
    
    if (!empty($type)) {
        $where_conditions[] = 'p.type = ?';
        $params[] = $type;
    }
    
    $where_clause = 'WHERE ' . implode(' AND ', $where_conditions);
    
    $query = "
        SELECT 
            p.*,
            u.username,
            u.full_name,
            u.profile_image,
            c.name as category_name,
            c.slug as category_slug,
            COUNT(DISTINCT l.id) as likes_count,
            COUNT(DISTINCT s.id) as saves_count,
            COUNT(DISTINCT cm.id) as comments_count
        FROM posts p
        LEFT JOIN users u ON p.user_id = u.id
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN likes l ON p.id = l.post_id
        LEFT JOIN saves s ON p.id = s.post_id
        LEFT JOIN comments cm ON p.id = cm.post_id
        $where_clause
        GROUP BY p.id
        ORDER BY p.created_at DESC
        LIMIT ? OFFSET ?
    ";
    
    $params[] = $limit;
    $params[] = $offset;
    
    try {
        $stmt = $pdo->prepare($query);
        $stmt->execute($params);
        $posts = $stmt->fetchAll();
        
        // Get images for each post
        foreach ($posts as &$post) {
            $stmt = $pdo->prepare("SELECT image_url, alt_text FROM post_images WHERE post_id = ? ORDER BY sort_order");
            $stmt->execute([$post['id']]);
            $post['images'] = $stmt->fetchAll();
        }
        
        json_response([
            'success' => true,
            'data' => $posts,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'has_more' => count($posts) === $limit
            ]
        ]);
        
    } catch (PDOException $e) {
        json_response(['error' => 'Database error: ' . $e->getMessage()], 500);
    }
}

function getPost($id) {
    global $pdo;
    
    $query = "
        SELECT 
            p.*,
            u.username,
            u.full_name,
            u.profile_image,
            c.name as category_name,
            c.slug as category_slug,
            COUNT(DISTINCT l.id) as likes_count,
            COUNT(DISTINCT s.id) as saves_count,
            COUNT(DISTINCT cm.id) as comments_count
        FROM posts p
        LEFT JOIN users u ON p.user_id = u.id
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN likes l ON p.id = l.post_id
        LEFT JOIN saves s ON p.id = s.post_id
        LEFT JOIN comments cm ON p.id = cm.post_id
        WHERE p.id = ? AND p.is_active = 1
        GROUP BY p.id
    ";
    
    try {
        $stmt = $pdo->prepare($query);
        $stmt->execute([$id]);
        $post = $stmt->fetch();
        
        if (!$post) {
            json_response(['error' => 'Post not found'], 404);
        }
        
        // Get images
        $stmt = $pdo->prepare("SELECT image_url, alt_text FROM post_images WHERE post_id = ? ORDER BY sort_order");
        $stmt->execute([$id]);
        $post['images'] = $stmt->fetchAll();
        
        // Get tags
        $stmt = $pdo->prepare("
            SELECT t.name 
            FROM tags t 
            JOIN post_tags pt ON t.id = pt.tag_id 
            WHERE pt.post_id = ?
        ");
        $stmt->execute([$id]);
        $post['tags'] = $stmt->fetchAll(PDO::FETCH_COLUMN);
        
        json_response([
            'success' => true,
            'data' => $post
        ]);
        
    } catch (PDOException $e) {
        json_response(['error' => 'Database error: ' . $e->getMessage()], 500);
    }
}

function createPost() {
    global $pdo;
    
    if (!is_logged_in()) {
        json_response(['error' => 'Authentication required'], 401);
    }
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        json_response(['error' => 'Invalid JSON input'], 400);
    }
    
    $required_fields = ['title', 'type'];
    foreach ($required_fields as $field) {
        if (empty($input[$field])) {
            json_response(['error' => "Field '$field' is required"], 400);
        }
    }
    
    try {
        $pdo->beginTransaction();
        
        $stmt = $pdo->prepare("
            INSERT INTO posts (user_id, category_id, title, description, content, price, currency, image_url, product_url, type)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            get_current_user_id(),
            $input['category_id'] ?? null,
            sanitize_input($input['title']),
            sanitize_input($input['description'] ?? ''),
            sanitize_input($input['content'] ?? ''),
            $input['price'] ?? null,
            $input['currency'] ?? 'TRY',
            $input['image_url'] ?? null,
            $input['product_url'] ?? null,
            $input['type']
        ]);
        
        $post_id = $pdo->lastInsertId();
        
        // Add images if provided
        if (!empty($input['images']) && is_array($input['images'])) {
            $stmt = $pdo->prepare("INSERT INTO post_images (post_id, image_url, alt_text, sort_order) VALUES (?, ?, ?, ?)");
            foreach ($input['images'] as $index => $image) {
                $stmt->execute([
                    $post_id,
                    $image['url'],
                    $image['alt'] ?? '',
                    $index
                ]);
            }
        }
        
        // Add tags if provided
        if (!empty($input['tags']) && is_array($input['tags'])) {
            foreach ($input['tags'] as $tag_name) {
                // Insert tag if not exists
                $stmt = $pdo->prepare("INSERT IGNORE INTO tags (name) VALUES (?)");
                $stmt->execute([sanitize_input($tag_name)]);
                
                // Get tag ID
                $stmt = $pdo->prepare("SELECT id FROM tags WHERE name = ?");
                $stmt->execute([sanitize_input($tag_name)]);
                $tag_id = $stmt->fetchColumn();
                
                // Link post to tag
                $stmt = $pdo->prepare("INSERT IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)");
                $stmt->execute([$post_id, $tag_id]);
            }
        }
        
        $pdo->commit();
        
        json_response([
            'success' => true,
            'message' => 'Post created successfully',
            'post_id' => $post_id
        ], 201);
        
    } catch (PDOException $e) {
        $pdo->rollback();
        json_response(['error' => 'Database error: ' . $e->getMessage()], 500);
    }
}

function updatePost($id) {
    global $pdo;
    
    if (!is_logged_in()) {
        json_response(['error' => 'Authentication required'], 401);
    }
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        json_response(['error' => 'Invalid JSON input'], 400);
    }
    
    // Check if user owns the post
    $stmt = $pdo->prepare("SELECT user_id FROM posts WHERE id = ?");
    $stmt->execute([$id]);
    $post = $stmt->fetch();
    
    if (!$post) {
        json_response(['error' => 'Post not found'], 404);
    }
    
    if ($post['user_id'] !== get_current_user_id()) {
        json_response(['error' => 'Permission denied'], 403);
    }
    
    try {
        $update_fields = [];
        $params = [];
        
        $allowed_fields = ['title', 'description', 'content', 'price', 'currency', 'category_id', 'image_url', 'product_url'];
        
        foreach ($allowed_fields as $field) {
            if (array_key_exists($field, $input)) {
                $update_fields[] = "$field = ?";
                $params[] = $field === 'title' || $field === 'description' || $field === 'content' 
                    ? sanitize_input($input[$field]) 
                    : $input[$field];
            }
        }
        
        if (empty($update_fields)) {
            json_response(['error' => 'No valid fields to update'], 400);
        }
        
        $params[] = $id;
        
        $stmt = $pdo->prepare("UPDATE posts SET " . implode(', ', $update_fields) . " WHERE id = ?");
        $stmt->execute($params);
        
        json_response([
            'success' => true,
            'message' => 'Post updated successfully'
        ]);
        
    } catch (PDOException $e) {
        json_response(['error' => 'Database error: ' . $e->getMessage()], 500);
    }
}

function deletePost($id) {
    global $pdo;
    
    if (!is_logged_in()) {
        json_response(['error' => 'Authentication required'], 401);
    }
    
    // Check if user owns the post
    $stmt = $pdo->prepare("SELECT user_id FROM posts WHERE id = ?");
    $stmt->execute([$id]);
    $post = $stmt->fetch();
    
    if (!$post) {
        json_response(['error' => 'Post not found'], 404);
    }
    
    if ($post['user_id'] !== get_current_user_id()) {
        json_response(['error' => 'Permission denied'], 403);
    }
    
    try {
        // Soft delete
        $stmt = $pdo->prepare("UPDATE posts SET is_active = 0 WHERE id = ?");
        $stmt->execute([$id]);
        
        json_response([
            'success' => true,
            'message' => 'Post deleted successfully'
        ]);
        
    } catch (PDOException $e) {
        json_response(['error' => 'Database error: ' . $e->getMessage()], 500);
    }
}
?>