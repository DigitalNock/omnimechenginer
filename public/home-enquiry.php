<?php
// Receives the enquiry form on the home page and emails it.
header('Content-Type: application/json');
$to   = 'omnimecheng@gmail.com';
$from = 'website@omnimechengineers.in'; // use a mailbox that exists on your hosting

function done($ok, $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
function field($k, $max) { return mb_substr(trim(strip_tags($_POST[$k] ?? '')), 0, $max); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') done(false, 405);
if (!empty($_POST['website'])) done(true); // spam bots fill this hidden box

$name    = str_replace(["\r", "\n"], ' ', field('name', 80));
$phone   = field('phone', 20);
$product = field('product', 80);
$message = field('message', 2000);
if ($name === '' || !preg_match('/^[0-9+ \-]{10,15}$/', $phone)) done(false, 422);

$body = "Name: $name\nPhone: $phone\nProduct: " . ($product ?: 'Not sure yet') . "\n\n$message\n";
$headers = "From: Omni Mech website <$from>\r\nContent-Type: text/plain; charset=UTF-8";
done(mail($to, 'Website enquiry', $body, $headers), 200);
