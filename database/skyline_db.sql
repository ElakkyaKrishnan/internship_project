-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 02, 2026 at 10:04 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `skyline_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `cart`
--

CREATE TABLE `cart` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `coupons`
--

CREATE TABLE `coupons` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `coupon_type` enum('fixed','percentage') NOT NULL,
  `purchase_price` decimal(10,2) DEFAULT 0.00,
  `discount_value` decimal(10,2) DEFAULT 0.00,
  `percentage_value` int(11) DEFAULT 0,
  `max_discount` decimal(10,2) DEFAULT 0.00,
  `expiry_minutes` int(11) DEFAULT 5,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `coupons`
--

INSERT INTO `coupons` (`id`, `title`, `coupon_type`, `purchase_price`, `discount_value`, `percentage_value`, `max_discount`, `expiry_minutes`, `created_at`) VALUES
(1, '$55 valid coupon', 'fixed', 50.00, 55.00, 0, 0.00, 5, '2026-05-24 14:48:00'),
(2, '10% OFF', 'percentage', 0.00, 0.00, 10, 100.00, 3, '2026-05-24 14:48:27');

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `type` varchar(50) DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `product_id`, `message`, `type`, `is_read`, `created_at`) VALUES
(1, 5, 29, '\ncoco sugar stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-23 15:17:36'),
(2, 6, 29, '\ncoco sugar stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-23 15:17:36'),
(3, 7, 29, '\ncoco sugar stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-23 15:17:36'),
(4, 5, 29, '\ncoco sugar stock is low.\nRemaining stock: 3\n', 'low_stock', 1, '2026-05-23 15:18:51'),
(5, 6, 29, '\ncoco sugar stock is low.\nRemaining stock: 3\n', 'low_stock', 1, '2026-05-23 15:18:51'),
(6, 7, 29, '\ncoco sugar stock is low.\nRemaining stock: 3\n', 'low_stock', 1, '2026-05-23 15:18:51'),
(7, 5, 29, '\ncoco sugar stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-23 15:22:08'),
(8, 6, 29, '\ncoco sugar stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-23 15:22:08'),
(9, 7, 29, '\ncoco sugar stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-23 15:22:08'),
(10, 5, 26, '\nCoco Milk stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-26 04:53:24'),
(11, 6, 26, '\nCoco Milk stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-26 04:53:24'),
(12, 3, 26, '\nCoco Milk stock is low.\nRemaining stock: 4\n', 'low_stock', 0, '2026-05-26 04:53:24'),
(13, 5, 26, '\nCoco Milk stock is low.\nRemaining stock: 3\n', 'low_stock', 1, '2026-05-26 04:53:27'),
(14, 6, 26, '\nCoco Milk stock is low.\nRemaining stock: 3\n', 'low_stock', 1, '2026-05-26 04:53:27'),
(15, 3, 26, '\nCoco Milk stock is low.\nRemaining stock: 3\n', 'low_stock', 0, '2026-05-26 04:53:27'),
(16, 5, 26, '\nCoco Milk stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-26 04:53:28'),
(17, 6, 26, '\nCoco Milk stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-26 04:53:28'),
(18, 3, 26, '\nCoco Milk stock is low.\nRemaining stock: 2\n', 'low_stock', 0, '2026-05-26 04:53:28'),
(19, 5, 26, '\nCoco Milk stock is low.\nRemaining stock: 1\n', 'low_stock', 1, '2026-05-26 04:53:29'),
(20, 6, 26, '\nCoco Milk stock is low.\nRemaining stock: 1\n', 'low_stock', 1, '2026-05-26 04:53:29'),
(21, 3, 26, '\nCoco Milk stock is low.\nRemaining stock: 1\n', 'low_stock', 0, '2026-05-26 04:53:29'),
(22, 5, 21, '\ncoconut candy stock is low.\nRemaining stock: 0\n', 'low_stock', 0, '2026-05-27 12:11:35'),
(23, 6, 21, '\ncoconut candy stock is low.\nRemaining stock: 0\n', 'low_stock', 1, '2026-05-27 12:11:35'),
(24, 1, 21, '\ncoconut candy stock is low.\nRemaining stock: 0\n', 'low_stock', 0, '2026-05-27 12:11:35'),
(25, 5, 30, '\nAminos stock is low.\nRemaining stock: 4\n', 'low_stock', 0, '2026-05-27 12:37:27'),
(26, 6, 30, '\nAminos stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-27 12:37:27'),
(27, 6, 30, '\nAminos stock is low.\nRemaining stock: 4\n', 'low_stock', 1, '2026-05-27 12:37:27'),
(28, 5, 28, '\nvinegar - syrup stock is low.\nRemaining stock: 1\n', 'low_stock', 0, '2026-05-27 12:37:30'),
(29, 6, 28, '\nvinegar - syrup stock is low.\nRemaining stock: 1\n', 'low_stock', 1, '2026-05-27 12:37:30'),
(30, 3, 28, '\nvinegar - syrup stock is low.\nRemaining stock: 1\n', 'low_stock', 0, '2026-05-27 12:37:30'),
(31, 5, 30, '\nAminos stock is low.\nRemaining stock: 2\n', 'low_stock', 0, '2026-05-27 14:50:55'),
(32, 6, 30, '\nAminos stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-27 14:50:55'),
(33, 6, 30, '\nAminos stock is low.\nRemaining stock: 2\n', 'low_stock', 1, '2026-05-27 14:50:55');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `items` varchar(255) DEFAULT NULL,
  `image` longtext DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `specs` text DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `stocks` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `description`, `items`, `image`, `price`, `specs`, `user_id`, `stocks`) VALUES
(2, 'coconut ', 'fresh', NULL, '[\"uploads/1779191576051.jpeg\",\"uploads/1779191576054.jpeg\",\"uploads/1779191576062.jpeg\",\"uploads/1779191576065.jpg\",\"uploads/1779191576078.jpeg\"]', 45.00, 'h,jh,jk', 1, 5),
(21, 'coconut candy', 'Fresh aromatic traditional indian sweet made of shreded coconut and sugar.', NULL, '[\"uploads/1779202369401.webp\",\"uploads/1779202369410.jpg\",\"uploads/1779202369417.jpg\",\"uploads/1779202369419.jpg\"]', 10.00, 'Fresh,Aromatic,Sweet', 1, 6),
(22, 'Coconut Cream', 'Freshly made coconut cream.Used for both cooking and skin care.', NULL, '[\"uploads/1779204276173.jpeg\",\"uploads/1779204276173.webp\",\"uploads/1779204276178.webp\"]', 100.00, 'Fresh,Flavour Free', 3, 55),
(23, 'Coconut Oil', 'Finely griended natural coconut oil.', NULL, '[\"uploads/1779204417117.jpg\",\"uploads/1779204417132.webp\",\"uploads/1779204417132.jpg\"]', 300.00, 'Flavour Free,Edible,Pure', 3, 45),
(24, 'Vinegar', 'Extracted from fermented coconut water', NULL, '[\"uploads/1779204855406.jpg\"]', 250.00, 'Fresh,Edible,Pure', 3, 9),
(25, 'Water', 'Tapped directly from the hollow center of young, green coconuts without any processing.', NULL, '[\"uploads/1779204966097.jpeg\",\"uploads/1779204966098.webp\",\"uploads/1779204966098.jpg\",\"uploads/1779204966114.jpg\"]', 200.00, 'Energitic,Protein', 3, 6),
(26, 'Coco Milk', 'Extracted by pressing or squeezing grated mature coconut meat, often with a little added water', NULL, '[\"uploads/1779205327906.jpg\",\"uploads/1779205327907.jpeg\"]', 49.00, 'Fresh,Flavour Free', 3, 11),
(27, 'Coco Peat', 'Extracted by separating the fibrous husk from the outer shell of the coconut, usually after soaking it in water.', NULL, '[\"uploads/1779205789875.jpeg\",\"uploads/1779205789876.webp\",\"uploads/1779205789886.jpg\"]', 400.00, 'High Protein', 3, 43),
(28, 'vinegar - syrup', 'derived from fermented coco water', NULL, '[\"uploads/1779254169919.jpg\",\"uploads/1779254169919.jpg\",\"uploads/1779254169920.jpeg\",\"uploads/1779254169921.webp\"]', 400.00, 'flavour free', 3, 4),
(29, 'coco sugar', 'extracted from concentrated coconut milk and water', NULL, '[\"uploads/1779342058612.jpeg\"]', 450.00, 'Fresh,Flavour Free', 7, 12),
(30, 'Aminos', 'sause from deep concenteration of coco milk', NULL, '[\"uploads/1779342215143.jpeg\"]', 500.00, 'Fresh', 6, 2);

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `purchased_coupons`
--

CREATE TABLE `purchased_coupons` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `coupon_id` int(11) NOT NULL,
  `is_used` tinyint(1) DEFAULT 0,
  `expires_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` varchar(20) DEFAULT 'Active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `purchased_coupons`
--

INSERT INTO `purchased_coupons` (`id`, `user_id`, `coupon_id`, `is_used`, `expires_at`, `created_at`, `status`) VALUES
(1, 6, 1, 0, '2026-05-24 21:02:39', '2026-05-24 15:27:39', 'Expired'),
(7, 6, 1, 1, '2026-05-25 20:52:55', '2026-05-25 15:17:55', 'Used'),
(8, 6, 2, 0, '2026-05-25 20:50:59', '2026-05-25 15:17:59', 'Expired'),
(9, 6, 1, 0, '2026-05-26 10:21:32', '2026-05-26 04:46:32', 'Expired'),
(10, 6, 2, 1, '2026-05-26 10:19:39', '2026-05-26 04:46:39', 'Used'),
(11, 6, 1, 0, '2026-05-26 10:26:53', '2026-05-26 04:51:53', 'Expired'),
(12, 6, 2, 1, '2026-05-26 10:24:56', '2026-05-26 04:51:56', 'Used'),
(13, 10, 1, 0, '2026-05-26 10:29:56', '2026-05-26 04:54:56', 'Expired'),
(14, 10, 2, 0, '2026-05-26 10:28:00', '2026-05-26 04:55:00', 'Expired'),
(15, 6, 1, 0, '2026-05-27 18:11:22', '2026-05-27 12:36:22', 'Expired'),
(16, 6, 2, 0, '2026-05-27 18:09:27', '2026-05-27 12:36:27', 'Expired'),
(17, 6, 1, 0, '2026-05-27 18:21:26', '2026-05-27 12:46:26', 'Expired'),
(18, 6, 2, 0, '2026-05-27 18:19:32', '2026-05-27 12:46:32', 'Expired'),
(19, 6, 1, 0, '2026-05-27 18:27:45', '2026-05-27 12:52:45', 'Expired'),
(20, 6, 2, 0, '2026-05-27 18:25:47', '2026-05-27 12:52:47', 'Expired'),
(21, 6, 1, 0, '2026-05-27 20:10:54', '2026-05-27 14:35:54', 'Expired'),
(22, 6, 2, 0, '2026-05-27 20:08:58', '2026-05-27 14:35:58', 'Expired'),
(23, 6, 1, 1, '2026-05-27 20:24:26', '2026-05-27 14:49:26', 'Used'),
(24, 6, 2, 1, '2026-05-27 20:23:06', '2026-05-27 14:50:06', 'Used'),
(25, 7, 1, 0, '2026-05-28 10:49:06', '2026-05-28 05:14:06', 'Expired'),
(26, 7, 2, 1, '2026-05-28 10:47:10', '2026-05-28 05:14:10', 'Used'),
(27, 6, 1, 0, '2026-05-28 10:54:52', '2026-05-28 05:19:52', 'Expired'),
(28, 6, 2, 0, '2026-05-28 10:52:55', '2026-05-28 05:19:55', 'Expired'),
(29, 12, 1, 1, '2026-05-28 11:13:10', '2026-05-28 05:38:10', 'Used'),
(30, 12, 2, 0, '2026-05-28 11:11:15', '2026-05-28 05:38:15', 'Expired');

-- --------------------------------------------------------

--
-- Table structure for table `ratings`
--

CREATE TABLE `ratings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ratings`
--

INSERT INTO `ratings` (`id`, `user_id`, `product_id`, `rating`, `created_at`) VALUES
(1, 6, 21, 4, '2026-05-21 06:28:08'),
(2, 10, 21, 2, '2026-05-21 06:29:36'),
(3, 10, 22, 4, '2026-05-21 06:55:31'),
(4, 6, 22, 2, '2026-05-21 06:57:43'),
(5, 10, 25, 4, '2026-05-21 08:46:18'),
(6, 5, 24, 4, '2026-05-22 04:39:11'),
(7, 5, 30, 4, '2026-05-22 04:59:23'),
(8, 7, 21, 5, '2026-05-22 06:05:39'),
(9, 6, 27, 4, '2026-05-22 09:18:17'),
(10, 6, 26, 4, '2026-05-26 04:42:08'),
(11, 10, 29, 4, '2026-05-26 04:55:25');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `review` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`id`, `product_id`, `user_id`, `username`, `review`, `created_at`, `image`) VALUES
(1, 22, 10, 'lily', 'good', '2026-05-21 06:57:06', NULL),
(2, 22, 6, 'admin', 'an amazing product', '2026-05-21 07:10:00', NULL),
(3, 22, 6, 'admin', 'bad', '2026-05-21 07:25:39', NULL),
(4, 21, 10, 'lily', 'tastier', '2026-05-21 08:37:27', NULL),
(5, 25, 10, 'lily', 'bhjjb', '2026-05-21 08:46:48', NULL),
(6, 25, 10, 'lily', 'good', '2026-05-21 08:47:02', NULL),
(7, 24, 5, 'ella', 'good', '2026-05-22 04:50:26', NULL),
(8, 30, 5, 'ella', 'good', '2026-05-22 04:59:37', NULL),
(9, 27, 6, 'admin', 'good', '2026-05-22 09:18:33', NULL),
(10, 22, 10, 'lily', 'good', '2026-05-22 09:23:38', NULL),
(11, 21, 6, 'admin', 'good quality', '2026-05-23 15:32:39', 'uploads/1779550359303.webp'),
(12, 29, 10, 'lily', 'good', '2026-05-26 04:55:43', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `sample_products`
--

CREATE TABLE `sample_products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` text DEFAULT NULL,
  `original_price` decimal(10,2) DEFAULT NULL,
  `sample_price` decimal(10,2) DEFAULT NULL,
  `stocks` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sample_products`
--

INSERT INTO `sample_products` (`id`, `name`, `description`, `image`, `original_price`, `sample_price`, `stocks`, `is_active`, `created_at`) VALUES
(1, 'coco chips', 'Travel size organic coconut oil sample', '[\"uploads/OIP (1).webp\"]', 15.00, 1.00, 100, 1, '2026-05-28 06:48:14'),
(2, 'Coconut Powder', 'Healthy coconut flavored protein snack', '[\"uploads/OIP.webp\"]', 12.00, 2.00, 100, 1, '2026-05-28 06:48:14'),
(3, 'Virgin Coconut Soap', 'Natural coconut handmade soap sample', '[\"uploads/1779954136983.jpg\"]', 10.00, 1.00, 100, 1, '2026-05-28 06:48:14'),
(4, 'Mini Coco Peat Pack', 'Small gardening coco peat sample', '[\"uploads/1779953988435.jpeg\"]', 18.00, 2.00, 100, 1, '2026-05-28 06:48:14'),
(5, 'Coconut Hair Serum', 'Trial pack coconut hair serum', '[\"uploads/1779953970797.jpg\"]', 20.00, 2.00, 100, 1, '2026-05-28 06:48:14'),
(6, 'Coconut Face Cream', 'Hydrating coconut face cream sample', '[\"uploads/1779953908100.jpeg\"]', 25.00, 2.00, 100, 1, '2026-05-28 06:48:14'),
(7, 'coconut oil', 'Crunchy coconut cookies sample pack', '[\"uploads/1779953714610.jpg\"]', 8.00, 1.00, 100, 1, '2026-05-28 06:48:14'),
(8, 'coconut', 'Refreshing coconut energy drink sample', '[\"uploads/coconut.jpg\"]', 14.00, 1.00, 100, 1, '2026-05-28 06:48:14');

-- --------------------------------------------------------

--
-- Table structure for table `shipments`
--

CREATE TABLE `shipments` (
  `id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `product_name` varchar(255) DEFAULT NULL,
  `buyer_id` int(11) DEFAULT NULL,
  `buyer_name` varchar(255) DEFAULT NULL,
  `vendor_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `total_price` decimal(10,2) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `order_group_id` varchar(255) DEFAULT NULL,
  `coupon_id` int(11) DEFAULT NULL,
  `coupon_discount` decimal(10,2) DEFAULT 0.00,
  `is_sample` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `shipments`
--

INSERT INTO `shipments` (`id`, `product_id`, `product_name`, `buyer_id`, `buyer_name`, `vendor_id`, `quantity`, `total_price`, `status`, `created_at`, `order_group_id`, `coupon_id`, `coupon_discount`, `is_sample`) VALUES
(1, 2, 'coconut ', 6, 'admin', 1, 1, 45.00, 'Accepted', '2026-05-21 08:26:43', NULL, NULL, 0.00, 0),
(2, 27, 'Coco Peat', 10, 'lily', 3, 1, 400.00, 'Accepted', '2026-05-21 08:38:33', NULL, NULL, 0.00, 0),
(3, 25, 'Water', 10, 'lily', 3, 1, 200.00, 'Rejected', '2026-05-21 08:47:16', NULL, NULL, 0.00, 0),
(4, 30, 'coco Aminos', 10, 'lily', 6, 4, 2000.00, 'Accepted', '2026-05-21 08:48:18', NULL, NULL, 0.00, 0),
(5, 30, 'coco Aminos', 5, 'ella', 6, 2, 1000.00, 'Accepted', '2026-05-22 04:59:15', NULL, NULL, 0.00, 0),
(6, 2, 'coconut ', 7, 'hariesh', 1, 1, 45.00, 'Accepted', '2026-05-22 06:33:22', NULL, NULL, 0.00, 0),
(7, 2, 'coconut ', 7, 'hariesh', 1, 1, 45.00, 'Rejected', '2026-05-22 06:37:52', NULL, NULL, 0.00, 0),
(8, 2, 'coconut ', 7, 'hariesh', 1, 4, 180.00, 'Rejected', '2026-05-22 06:39:44', NULL, NULL, 0.00, 0),
(9, 2, 'coconut ', 7, 'hariesh', 1, 1, 45.00, 'Rejected', '2026-05-22 06:41:16', NULL, NULL, 0.00, 0),
(10, 2, 'coconut ', 7, 'hariesh', 1, 1, 45.00, 'Accepted', '2026-05-22 06:42:55', NULL, NULL, 0.00, 0),
(11, 23, 'Coconut Oil', 7, 'hariesh', 3, 1, 300.00, 'Accepted', '2026-05-22 06:47:31', NULL, NULL, 0.00, 0),
(12, 23, 'Coconut Oil', 7, 'hariesh', 3, 1, 300.00, 'Accepted', '2026-05-22 06:47:36', NULL, NULL, 0.00, 0),
(13, 21, 'coconut candy', 6, 'admin', 1, 4, 40.00, 'Rejected', '2026-05-22 06:49:32', NULL, NULL, 0.00, 0),
(14, 21, 'coconut candy', 6, 'admin', 1, 1, 10.00, 'Accepted', '2026-05-22 06:52:26', NULL, NULL, 0.00, 0),
(15, 21, 'coconut candy', 6, 'admin', 1, 1, 10.00, 'Rejected', '2026-05-22 06:52:39', NULL, NULL, 0.00, 0),
(16, 21, 'coconut candy', 6, 'admin', 1, 1, 10.00, 'Rejected', '2026-05-22 06:54:10', NULL, NULL, 0.00, 0),
(17, 22, 'Coconut Cream', 6, 'admin', 3, 4, 400.00, 'Accepted', '2026-05-22 07:03:51', NULL, NULL, 0.00, 0),
(18, 22, 'Coconut Cream', 6, 'admin', 3, 1, 100.00, 'Accepted', '2026-05-22 07:03:59', NULL, NULL, 0.00, 0),
(19, 21, 'coconut candy', 6, 'admin', 1, 3, 30.00, 'Rejected', '2026-05-22 07:20:07', NULL, NULL, 0.00, 0),
(20, 22, 'Coconut Cream', 6, 'admin', 3, 1, 100.00, 'Rejected', '2026-05-22 07:44:05', NULL, NULL, 0.00, 0),
(21, 22, 'Coconut Cream', 6, 'admin', 3, 1, 100.00, 'Rejected', '2026-05-22 08:04:57', NULL, NULL, 0.00, 0),
(22, 22, 'Coconut Cream', 6, 'admin', 3, 3, 300.00, 'Rejected', '2026-05-22 08:05:25', NULL, NULL, 0.00, 0),
(23, 22, 'Coconut Cream', 6, 'admin', 3, 3, 300.00, 'Rejected', '2026-05-22 08:05:28', NULL, NULL, 0.00, 0),
(24, 22, 'Coconut Cream', 6, 'admin', 3, 3, 300.00, 'Rejected', '2026-05-22 08:05:33', NULL, NULL, 0.00, 0),
(25, 22, 'Coconut Cream', 6, 'admin', 3, 1, 100.00, 'Rejected', '2026-05-22 09:04:36', NULL, NULL, 0.00, 0),
(26, 23, 'Coconut Oil', 6, 'admin', 3, 1, 300.00, 'Rejected', '2026-05-22 09:05:08', NULL, NULL, 0.00, 0),
(27, 23, 'Coconut Oil', 6, 'admin', 3, 1, 300.00, 'Rejected', '2026-05-22 09:06:21', NULL, NULL, 0.00, 0),
(28, 23, 'Coconut Oil', 6, 'admin', 3, 1, 300.00, 'Accepted', '2026-05-22 09:14:43', NULL, NULL, 0.00, 0),
(29, 23, 'Coconut Oil', 6, 'admin', 3, 1, 300.00, 'Accepted', '2026-05-22 09:15:19', NULL, NULL, 0.00, 0),
(30, 27, 'Coco Peat', 6, 'admin', 3, 3, 1200.00, 'Accepted', '2026-05-22 09:18:40', NULL, NULL, 0.00, 0),
(31, 27, 'Coco Peat', 6, 'admin', 3, 1, 400.00, 'Accepted', '2026-05-22 09:19:27', NULL, NULL, 0.00, 0),
(32, 22, 'Coconut Cream', 6, 'admin', 3, 3, 300.00, 'Accepted', '2026-05-22 09:20:54', NULL, NULL, 0.00, 0),
(33, 28, 'vinegar - syrup', 6, 'admin', 3, 1, 400.00, 'Accepted', '2026-05-23 14:08:52', NULL, NULL, 0.00, 0),
(34, 28, 'vinegar - syrup', 6, 'admin', 3, 1, 400.00, 'Accepted', '2026-05-23 14:13:33', NULL, NULL, 0.00, 0),
(35, 21, 'coconut candy', 6, 'admin', 1, 1, 10.00, 'Rejected', '2026-05-23 14:23:36', NULL, NULL, 0.00, 0),
(36, 21, 'coconut candy', 6, 'admin', 1, 1, 10.00, 'Accepted', '2026-05-23 15:09:48', NULL, NULL, 0.00, 0),
(37, 29, 'coco sugar', 6, 'admin', 7, 2, 900.00, 'Accepted', '2026-05-23 15:17:09', NULL, NULL, 0.00, 0),
(38, 29, 'coco sugar', 6, 'admin', 7, 1, 450.00, 'Accepted', '2026-05-23 15:18:34', NULL, NULL, 0.00, 0),
(39, 29, 'coco sugar', 6, 'admin', 7, 1, 450.00, 'Accepted', '2026-05-23 15:21:52', NULL, NULL, 0.00, 0),
(40, 26, 'Coco Milk', 6, 'admin', 3, 1, 49.00, 'Accepted', '2026-05-25 14:40:30', NULL, NULL, 0.00, 0),
(41, 26, 'Coco Milk', 6, 'admin', 3, 1, 0.00, 'Accepted', '2026-05-25 14:41:49', NULL, NULL, 0.00, 0),
(42, 26, 'Coco Milk', 6, 'admin', 3, 1, 44.10, 'Accepted', '2026-05-25 14:55:35', NULL, NULL, 0.00, 0),
(43, 26, 'Coco Milk', 6, 'admin', 3, 2, 43.00, 'Accepted', '2026-05-25 15:18:23', NULL, NULL, 0.00, 0),
(44, 25, 'Water', 6, 'admin', 3, 1, 180.00, 'Accepted', '2026-05-26 04:47:05', NULL, NULL, 0.00, 0),
(45, 26, 'Coco Milk', 6, 'admin', 3, 1, 44.10, 'Accepted', '2026-05-26 04:52:35', NULL, NULL, 0.00, 0),
(46, 30, 'coco Aminos', 5, 'ella', NULL, 2, 1000.00, 'Accepted', '2026-05-27 09:22:22', 'ORDER_1779873742005', NULL, 0.00, 0),
(47, 30, 'coco Aminos', 5, 'ella', NULL, 2, 1000.00, 'Accepted', '2026-05-27 09:48:41', 'ORDER_1779875321362', NULL, 0.00, 0),
(48, 30, 'coco Aminos', 5, 'ella', NULL, 2, 1000.00, 'Accepted', '2026-05-27 10:19:55', 'ORDER_1779877195774', NULL, 0.00, 0),
(49, 30, 'coco Aminos', 5, 'ella', NULL, 2, 1000.00, 'Accepted', '2026-05-27 11:45:43', 'ORDER_1779882343578', NULL, 0.00, 0),
(50, 30, 'coco Aminos', 5, 'ella', NULL, 1, 500.00, 'Accepted', '2026-05-27 12:11:02', 'ORDER_1779883862277', NULL, 0.00, 0),
(51, 30, 'coco Aminos', 5, 'ella', NULL, 1, 500.00, 'Accepted', '2026-05-27 12:11:14', 'ORDER_1779883874300', NULL, 0.00, 0),
(52, 21, 'coconut candy', 5, 'ella', NULL, 1, 10.00, 'Accepted', '2026-05-27 12:11:14', 'ORDER_1779883874300', NULL, 0.00, 0),
(53, 28, 'vinegar - syrup', 6, 'admin', NULL, 1, 400.00, 'Accepted', '2026-05-27 12:37:08', 'ORDER_1779885428991', NULL, 0.00, 0),
(54, 30, 'Aminos', 6, 'admin', NULL, 1, 500.00, 'Accepted', '2026-05-27 12:37:09', 'ORDER_1779885428991', NULL, 0.00, 0),
(55, 25, 'Water', 6, 'admin', NULL, 2, 400.00, 'Accepted', '2026-05-27 12:37:09', 'ORDER_1779885428991', NULL, 0.00, 0),
(56, 25, 'Water', 6, 'admin', NULL, 1, 200.00, 'Accepted', '2026-05-27 12:55:03', 'ORDER_1779886503418', NULL, 0.00, 0),
(57, 25, 'Water', 6, 'admin', NULL, 1, 200.00, 'Accepted', '2026-05-27 14:37:36', 'ORDER_1779892656511', NULL, 0.00, 0),
(58, 25, 'Water', 6, 'admin', NULL, 1, 200.00, 'Accepted', '2026-05-27 14:49:58', 'ORDER_1779893398591', 23, 55.00, 0),
(59, 25, 'Water', 6, 'admin', NULL, 1, 200.00, 'Accepted', '2026-05-27 14:50:46', 'ORDER_1779893446492', 24, 0.00, 0),
(60, 30, 'Aminos', 6, 'admin', NULL, 2, 1000.00, 'Accepted', '2026-05-27 14:50:46', 'ORDER_1779893446492', 24, 0.00, 0),
(61, 24, 'Vinegar', 6, 'admin', NULL, 1, 250.00, 'Rejected', '2026-05-27 15:05:47', 'ORDER_1779894347479', NULL, 0.00, 0),
(62, 2, 'coconut ', 7, 'hariesh', NULL, 1, 45.00, 'Accepted', '2026-05-28 05:15:06', 'ORDER_1779945306007', 26, 0.00, 0),
(63, 2, 'coconut ', 7, 'hariesh', NULL, 1, 45.00, 'Rejected', '2026-05-28 05:15:18', 'ORDER_1779945318822', 26, 0.00, 0),
(64, 29, 'coco sugar', 7, 'hariesh', NULL, 1, 450.00, 'Accepted', '2026-05-28 05:15:18', 'ORDER_1779945318822', 26, 0.00, 0),
(65, 26, 'Coco Milk', 12, 'nina', NULL, 1, 49.00, 'Rejected', '2026-05-28 05:38:33', 'ORDER_1779946713275', 29, 55.00, 0),
(66, 25, 'Water', 12, 'nina', NULL, 1, 200.00, 'Accepted', '2026-05-28 05:38:33', 'ORDER_1779946713275', 29, 55.00, 0),
(67, 29, 'coco sugar', 6, 'admin', NULL, 1, 450.00, 'Pending', '2026-05-28 05:47:19', 'ORDER_1779947239633', NULL, 0.00, 0),
(68, 22, 'Coconut Cream', 6, 'admin', NULL, 1, 100.00, 'Pending', '2026-05-28 07:47:47', 'ORDER_1779954467792', NULL, 0.00, 0),
(69, 24, 'Vinegar', 6, 'admin', NULL, 4, 1000.00, 'Pending', '2026-05-28 07:47:47', 'ORDER_1779954467792', NULL, 0.00, 0),
(70, 9, 'milk powder', 6, 'admin', NULL, 1, 3.00, 'Pending', '2026-05-28 07:47:47', 'ORDER_1779954467792', NULL, 0.00, 1);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `cart` longtext DEFAULT NULL,
  `wishlist` longtext DEFAULT NULL,
  `is_admin` tinyint(1) DEFAULT 0,
  `is_blocked` tinyint(1) DEFAULT 0,
  `role` varchar(50) DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `cart`, `wishlist`, `is_admin`, `is_blocked`, `role`) VALUES
(5, 'ella', '$2b$10$SXjEVmrCbqfMgfJb7UKMQetFNR5gq/LLNqCPbINiOd6WASFYbsvwK', '[]', '[{\"id\":30,\"name\":\"coco Aminos\",\"description\":\"sause from deep concenteration of coco milk\",\"items\":null,\"image\":\"[\\\"uploads/1779342215143.jpeg\\\"]\",\"price\":\"500.00\",\"specs\":\"Fresh\",\"user_id\":6,\"images\":[\"uploads/1779342215143.jpeg\"]}]', 0, 0, 'admin'),
(6, 'admin', '$2b$10$Kd9hbiKb7XQfBc/KLBcA3OoutMjZP0mCmd.38FBWsOZ421j7VH4ja', '[{\"id\":21,\"name\":\"coconut candy\",\"description\":\"Fresh aromatic traditional indian sweet made of shreded coconut and sugar.\",\"items\":null,\"image\":\"[\\\"uploads/1779202369401.webp\\\",\\\"uploads/1779202369410.jpg\\\",\\\"uploads/1779202369417.jpg\\\",\\\"uploads/1779202369419.jpg\\\"]\",\"price\":\"10.00\",\"specs\":\"Fresh,Aromatic,Sweet\",\"user_id\":1,\"stocks\":6,\"images\":[\"uploads/1779202369401.webp\",\"uploads/1779202369410.jpg\",\"uploads/1779202369417.jpg\",\"uploads/1779202369419.jpg\"],\"quantity\":1},{\"id\":24,\"name\":\"Vinegar\",\"description\":\"Extracted from fermented coconut water\",\"items\":null,\"image\":\"[\\\"uploads/1779204855406.jpg\\\"]\",\"price\":\"250.00\",\"specs\":\"Fresh,Edible,Pure\",\"user_id\":3,\"stocks\":9,\"images\":[\"uploads/1779204855406.jpg\"],\"quantity\":1},{\"id\":29,\"name\":\"coco sugar\",\"description\":\"extracted from concentrated coconut milk and water\",\"items\":null,\"image\":\"[\\\"uploads/1779342058612.jpeg\\\"]\",\"price\":\"450.00\",\"specs\":\"Fresh,Flavour Free\",\"user_id\":7,\"stocks\":12,\"images\":[\"uploads/1779342058612.jpeg\"],\"quantity\":1}]', '[{\"id\":21,\"name\":\"coconut candy\",\"description\":\"Fresh aromatic traditional indian sweet made of shreded coconut and sugar.\",\"items\":null,\"image\":\"[\\\"uploads/1779202369401.webp\\\",\\\"uploads/1779202369410.jpg\\\",\\\"uploads/1779202369417.jpg\\\",\\\"uploads/1779202369419.jpg\\\"]\",\"price\":\"10.00\",\"specs\":\"Fresh,Aromatic,Sweet\",\"user_id\":1,\"images\":[\"uploads/1779202369401.webp\",\"uploads/1779202369410.jpg\",\"uploads/1779202369417.jpg\",\"uploads/1779202369419.jpg\"]},{\"id\":22,\"name\":\"Coconut Cream\",\"description\":\"Freshly made coconut cream.Used for both cooking and skin care.\",\"items\":null,\"image\":\"[\\\"uploads/1779204276173.jpeg\\\",\\\"uploads/1779204276173.webp\\\",\\\"uploads/1779204276178.webp\\\"]\",\"price\":\"100.00\",\"specs\":\"Fresh,Flavour Free\",\"user_id\":3,\"images\":[\"uploads/1779204276173.jpeg\",\"uploads/1779204276173.webp\",\"uploads/1779204276178.webp\"]}]', 1, 0, 'super_admin'),
(7, 'hariesh', '$2b$10$s62Ph4HmS8daObBW5jw9ReAT7zFmWWtwlKNhn.O2FwpJoa7dkK3b2', '[]', NULL, 0, 0, 'vendor'),
(8, 'kk', '$2b$10$TtRKKv0m5TC7wi8JuEVsTOaFx8Ynn5wcNz60rp6/d8F/sBG3nmNGC', '[{\"id\":24,\"name\":\"Vinegar\",\"description\":\"Extracted from fermented coconut water\",\"items\":null,\"image\":\"[\\\"uploads/1779204855406.jpg\\\"]\",\"price\":\"250.00\",\"specs\":\"Fresh,Edible,Pure\",\"user_id\":3,\"images\":[\"uploads/1779204855406.jpg\"],\"quantity\":1},{\"id\":23,\"name\":\"Coconut Oil\",\"description\":\"Finely griended natural coconut oil.\",\"items\":null,\"image\":\"[\\\"uploads/1779204417117.jpg\\\",\\\"uploads/1779204417132.webp\\\",\\\"uploads/1779204417132.jpg\\\"]\",\"price\":\"300.00\",\"specs\":\"Flavour Free,Edible,Pure\",\"user_id\":3,\"images\":[\"uploads/1779204417117.jpg\",\"uploads/1779204417132.webp\",\"uploads/1779204417132.jpg\"],\"quantity\":1},{\"id\":27,\"name\":\"Coco Peat\",\"description\":\"Extracted by separating the fibrous husk from the outer shell of the coconut, usually after soaking it in water.\",\"items\":null,\"image\":\"[\\\"uploads/1779205789875.jpeg\\\",\\\"uploads/1779205789876.webp\\\",\\\"uploads/1779205789886.jpg\\\"]\",\"price\":\"400.00\",\"specs\":\"High Protein\",\"user_id\":3,\"images\":[\"uploads/1779205789875.jpeg\",\"uploads/1779205789876.webp\",\"uploads/1779205789886.jpg\"],\"quantity\":1}]', '[{\"id\":24,\"name\":\"Vinegar\",\"description\":\"Extracted from fermented coconut water\",\"items\":null,\"image\":\"[\\\"uploads/1779204855406.jpg\\\"]\",\"price\":\"250.00\",\"specs\":\"Fresh,Edible,Pure\",\"user_id\":3,\"images\":[\"uploads/1779204855406.jpg\"]},{\"id\":23,\"name\":\"Coconut Oil\",\"description\":\"Finely griended natural coconut oil.\",\"items\":null,\"image\":\"[\\\"uploads/1779204417117.jpg\\\",\\\"uploads/1779204417132.webp\\\",\\\"uploads/1779204417132.jpg\\\"]\",\"price\":\"300.00\",\"specs\":\"Flavour Free,Edible,Pure\",\"user_id\":3,\"images\":[\"uploads/1779204417117.jpg\",\"uploads/1779204417132.webp\",\"uploads/1779204417132.jpg\"]},{\"id\":27,\"name\":\"Coco Peat\",\"description\":\"Extracted by separating the fibrous husk from the outer shell of the coconut, usually after soaking it in water.\",\"items\":null,\"image\":\"[\\\"uploads/1779205789875.jpeg\\\",\\\"uploads/1779205789876.webp\\\",\\\"uploads/1779205789886.jpg\\\"]\",\"price\":\"400.00\",\"specs\":\"High Protein\",\"user_id\":3,\"images\":[\"uploads/1779205789875.jpeg\",\"uploads/1779205789876.webp\",\"uploads/1779205789886.jpg\"]}]', 1, 0, 'user'),
(9, 'riya', '$2b$10$M4sDCy3U0KwshB0euHu2bugZXG4wOpQIy1tXJT/zEaq7p7lESZnxO', NULL, NULL, 0, 0, 'user'),
(10, 'lily', '$2b$10$GeKsZDKx.k6jvEfLL3PIiuVwd2cmnfhjCbQev3Su6TqmVe9rp44fe', '[{\"id\":22,\"name\":\"Coconut Cream\",\"description\":\"Freshly made coconut cream.Used for both cooking and skin care.\",\"items\":null,\"image\":\"[\\\"uploads/1779204276173.jpeg\\\",\\\"uploads/1779204276173.webp\\\",\\\"uploads/1779204276178.webp\\\"]\",\"price\":\"100.00\",\"specs\":\"Fresh,Flavour Free\",\"user_id\":3,\"stocks\":0,\"images\":[\"uploads/1779204276173.jpeg\",\"uploads/1779204276173.webp\",\"uploads/1779204276178.webp\"],\"quantity\":1},{\"id\":26,\"name\":\"Coco Milk\",\"description\":\"Extracted by pressing or squeezing grated mature coconut meat, often with a little added water\",\"items\":null,\"image\":\"[\\\"uploads/1779205327906.jpg\\\",\\\"uploads/1779205327907.jpeg\\\"]\",\"price\":\"49.00\",\"specs\":\"Fresh,Flavour Free\",\"user_id\":3,\"stocks\":1,\"images\":[\"uploads/1779205327906.jpg\",\"uploads/1779205327907.jpeg\"],\"quantity\":1}]', '[{\"id\":21,\"name\":\"coconut candy\",\"description\":\"Fresh aromatic traditional indian sweet made of shreded coconut and sugar.\",\"items\":null,\"image\":\"[\\\"uploads/1779202369401.webp\\\",\\\"uploads/1779202369410.jpg\\\",\\\"uploads/1779202369417.jpg\\\",\\\"uploads/1779202369419.jpg\\\"]\",\"price\":\"10.00\",\"specs\":\"Fresh,Aromatic,Sweet\",\"user_id\":1,\"images\":[\"uploads/1779202369401.webp\",\"uploads/1779202369410.jpg\",\"uploads/1779202369417.jpg\",\"uploads/1779202369419.jpg\"]},{\"id\":25,\"name\":\"Water\",\"description\":\"Tapped directly from the hollow center of young, green coconuts without any processing.\",\"items\":null,\"image\":\"[\\\"uploads/1779204966097.jpeg\\\",\\\"uploads/1779204966098.webp\\\",\\\"uploads/1779204966098.jpg\\\",\\\"uploads/1779204966114.jpg\\\"]\",\"price\":\"200.00\",\"specs\":\"Energitic,Protein\",\"user_id\":3,\"images\":[\"uploads/1779204966097.jpeg\",\"uploads/1779204966098.webp\",\"uploads/1779204966098.jpg\",\"uploads/1779204966114.jpg\"]}]', 0, 0, 'user'),
(11, 'miya', '$2b$10$qDTT7vz/jWSOTiH7rPppZublYew3jm47nBrLwnN7GZqvIqozxvYq2', '[{\"id\":21,\"name\":\"coconut candy\",\"description\":\"Fresh aromatic traditional indian sweet made of shreded coconut and sugar.\",\"items\":null,\"image\":\"[\\\"uploads/1779202369401.webp\\\",\\\"uploads/1779202369410.jpg\\\",\\\"uploads/1779202369417.jpg\\\",\\\"uploads/1779202369419.jpg\\\"]\",\"price\":\"10.00\",\"specs\":\"Fresh,Aromatic,Sweet\",\"user_id\":1,\"stocks\":1,\"images\":[\"uploads/1779202369401.webp\",\"uploads/1779202369410.jpg\",\"uploads/1779202369417.jpg\",\"uploads/1779202369419.jpg\"],\"quantity\":3}]', NULL, 0, 0, 'user'),
(12, 'nina', '$2b$10$i.DsRhzyDvHo8/FoK4YaR.8YGVffpbuHXaS4iaNbRZGuS1r2exr6m', '[]', NULL, 0, 0, 'user');

-- --------------------------------------------------------

--
-- Table structure for table `wishlist`
--

CREATE TABLE `wishlist` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `coupons`
--
ALTER TABLE `coupons`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `purchased_coupons`
--
ALTER TABLE `purchased_coupons`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ratings`
--
ALTER TABLE `ratings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sample_products`
--
ALTER TABLE `sample_products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `shipments`
--
ALTER TABLE `shipments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `wishlist`
--
ALTER TABLE `wishlist`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `coupons`
--
ALTER TABLE `coupons`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `purchased_coupons`
--
ALTER TABLE `purchased_coupons`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `ratings`
--
ALTER TABLE `ratings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `sample_products`
--
ALTER TABLE `sample_products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `shipments`
--
ALTER TABLE `shipments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=71;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `wishlist`
--
ALTER TABLE `wishlist`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `wishlist`
--
ALTER TABLE `wishlist`
  ADD CONSTRAINT `wishlist_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `wishlist_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
