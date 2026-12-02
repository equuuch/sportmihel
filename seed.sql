-- ========================================================
-- Тестовое наполнение базы данных SportМихэль (ПР №15–18)
-- Пароль администратора (admin@sportmihel.ru): admin123
-- Пароль обычных пользователей: 123456
-- ========================================================

USE `sport_users_db`;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `order_items`;
TRUNCATE TABLE `orders`;
TRUNCATE TABLE `requests`;
SET FOREIGN_KEY_CHECKS = 1;

INSERT IGNORE INTO `users` (`name`, `email`, `password`, `role`) VALUES
  ('Администратор SportМихэль', 'admin@sportmihel.ru', '$2b$10$XlHjn7nnSMMlLKs5wAdVx.XCWsrjcXroqEIP0kYs0Tab6o0Ef8ixS', 'admin'),
  ('Иван Петров', 'ivan@mail.ru', '$2b$10$ki3pritEweRO3JwaHvepPu6x.L3EGZtcHAQ9P/vzQAQP4db3ELv52', 'user'),
  ('Елена Смирнова', 'elena@mail.ru', '$2b$10$ki3pritEweRO3JwaHvepPu6x.L3EGZtcHAQ9P/vzQAQP4db3ELv52', 'user');

INSERT INTO `requests` (`name`, `email`, `phone`, `topic`, `message`, `status`, `admin_comment`) VALUES
  ('Михаил Соколов', 'mikhail@mail.ru', '+7 (911) 234-56-78', 'Подбор спортивного питания', 'Помогите подобрать сывороточный протеин и креатин для набора массы.', 'new', NULL),
  ('Анна Волкова', 'anna@mail.ru', '+7 (926) 345-67-89', 'Восстановление и аминокислоты BCAA', 'Интересует BCAA 8:1:1 для бега на длинные дистанции, какой вкус в наличии?', 'in_progress', 'Менеджер уточняет остатки на складе'),
  ('Дмитрий Орлов', 'dmitry@mail.ru', '+7 (903) 456-78-90', 'Консультация по протеину и набору массы', 'Нужен изолят без лактозы для периода сушки, стаж тренировок 2 года.', 'accepted', 'Согласована доставка ISO Zero на завтра'),
  ('Олег Кузнецов', 'oleg@mail.ru', '+7 (915) 567-89-01', 'Оптовый заказ / сотрудничество', 'Хотим закупить 5 банок по минимальной партии для домашнего зала.', 'rejected', 'Оптовые цены действуют от 20 единиц товара'),
  ('Екатерина Попова', 'katya@mail.ru', '+7 (999) 678-90-12', 'Подбор спортивного питания', 'Нужен комплекс мультивитаминов на осенне-зимний сезон.', 'completed', 'Заказ передан клиенту, консультация проведена');

INSERT INTO `orders` (`id`, `user_id`, `customer_name`, `customer_phone`, `customer_email`, `delivery_address`, `total_price`, `status`) VALUES
  (1, 2, 'Иван Петров', '+7 (916) 111-22-33', 'ivan@mail.ru', 'г. Москва, ул. Спортивная, д. 12, кв. 45', 4580, 'new'),
  (2, 3, 'Елена Смирнова', '+7 (921) 222-33-44', 'elena@mail.ru', 'г. Санкт-Петербург, Невский пр., д. 88, кв. 14', 3540, 'completed'),
  (3, NULL, 'Алексей Новиков', '+7 (905) 333-44-55', 'alexey@mail.ru', 'г. Казань, ул. Баумана, д. 5, кв. 7', 5540, 'in_progress');

INSERT INTO `order_items` (`order_id`, `product_id`, `product_title`, `price`, `quantity`) VALUES
  (1, 1, 'Сывороточный протеин 100% Gold Whey', 3190, 1),
  (1, 3, 'Креатин Моногидрат UltraPure 300g', 1390, 1),
  (2, 2, 'Аминокислотный комплекс BCAA 8:1:1', 1890, 1),
  (2, 4, 'Мультивитамины Daily Sport Pack', 1650, 1),
  (3, 5, 'Изолят сывороточного белка ISO Zero', 3890, 1),
  (3, 4, 'Мультивитамины Daily Sport Pack', 1650, 1);
