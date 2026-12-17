TRUNCATE TABLE notices;

INSERT INTO notices (title, body) VALUES
  ('システムメンテナンスのお知らせ', '12/10の22時〜23時は利用できません。'),
  ('年末年始の休みについて', '12/29〜1/3はお休みです。');

TRUNCATE TABLE users;

INSERT INTO users (login_id, password, role) VALUES
  ('user01', 'password', 'USER'),
  ('admin01', 'password', 'ADMIN');
