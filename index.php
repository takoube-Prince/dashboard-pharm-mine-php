<?php
$standalone_page = ["404", "login"];

$request_uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$routes = require "./routes/web.php";

$request_uri = rtrim($request_uri, "/") ?: "/";

if(array_key_exists($request_uri, $routes)){

    $page = $routes[$request_uri];
}else{

    http_response_code(404);
    $page = "404";
}
?>

<!DOCTYPE html>
<html lang="en">
    <?php if(in_array($page, $standalone_page)): ?>

        <?php include "./views/pages/{$page}.php"; ?>
    <?php else: ?>
<head>
    
    <?php include './views/components/head.php'; 

        if($page === "home"){
            echo '<style>
                    #dash_link{
                        background-color: #27A9E3;
                        color: white;

                    }
            </style>';
        }elseif($page === "commandes"){
            echo '<style>
                    #cmd_link{
                        background-color: #27A9E3;
                        color: white;
                    }
            </style>';
        }elseif($page === "medicaments"){
            echo '<style>
                    #med_link{
                        background-color: #27A9E3;
                        color: white;
                    }
            </style>';
        }elseif($page === "utilisateurs"){
            echo '<style>
                    #util_link{
                        background-color: #27A9E3;
                        color: white;
                    }
            </style>';
        }else{
            echo '<style>
                    .nav_column a{
                        background-color: none;
                        color: #A7ABAF;
                    }
            </style>';
        }
    ?>

</head>
<body>
    

    <div class="container">
        <div class="top">

            <?php include './views/components/top.php'; ?>
        </div>
        <div class="content">
            <div class="nav_column">

                <?php include './views/components/sidebar.php'; ?>
            </div>
            <div class="main_content">
                <div class="main">

                    <!-- position absolute divs -->
                    <?php include './views/components/accounts.php' ?>
                    <!-- ********** -->
                    
                    <!-- actual content -->
                    <?php
                        if($page === "404"){
                            echo '<h2>Error</h2>';
                        }else{
                            include "./views/pages/{$page}.php";
                        }
                    ?>
                    <!-- ********** -->

                    <!-- footer -->
                    <?php include './views/components/footer.php' ?>
                    <!-- ********** -->
                </div>
            </div>
        </div>
    </div>


    <?php include './views/components/script.php'; ?>
</body>

    <?php endif; ?>
    
</html>