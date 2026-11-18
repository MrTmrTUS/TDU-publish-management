-- Kiểm thử kê khai bài báo, cấp mã tự động và kho ảnh minh chứng. Chạy sau 02_rls_tests.sql (dùng lại người dùng ở đó).
\set QUIET on
\pset format unaligned
\pset tuples_only on
create or replace function pg_temp.t(name text, ok boolean) returns text language sql as $$ select case when ok then 'PASS  ' else 'FAIL  ' end || name $$;
grant execute on function pg_temp.t(text, boolean) to anon, authenticated;
-- G1 = ...01, G2 = ...02, A quản trị = ...0a, C điều phối = ...0c, L lãnh đạo = ...0d
insert into app_data (collection,id,data,readers) values
 ('declarations','KK-1','{"id":"KK-1","ownerId":"00000000-0000-0000-0000-000000000001","status":"cho_kiem_tra","review":{}}','{00000000-0000-0000-0000-000000000001}'),
 ('declarations','KK-2','{"id":"KK-2","ownerId":"00000000-0000-0000-0000-000000000002","status":"can_bo_sung","review":{"requestNote":"Bổ sung ảnh"}}','{00000000-0000-0000-0000-000000000002}'),
 ('declarations','KK-3','{"id":"KK-3","ownerId":"00000000-0000-0000-0000-000000000001","status":"dang_kiem_tra","review":{"checkerId":"00000000-0000-0000-0000-00000000000a"}}','{00000000-0000-0000-0000-000000000001}');
select pg_temp.t('collection declarations được chấp nhận', (select count(*) from app_data where collection='declarations') = 3);
do $$ begin insert into app_data values ('khac','x','{}','{}'); raise notice 'FAIL  collection lạ vẫn ghi được';
  exception when others then raise notice 'PASS  collection lạ bị chặn'; end $$;

-- ===== Giảng viên G1 =====
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select pg_temp.t('G1 chỉ thấy kê khai của mình', (select string_agg(id, ',' order by id) from app_data where collection='declarations') = 'KK-1,KK-3');
do $$ begin insert into app_data values ('declarations','KK-10','{"id":"KK-10","ownerId":"00000000-0000-0000-0000-000000000001","status":"cho_kiem_tra","review":{},"title":"A"}','{00000000-0000-0000-0000-000000000001}');
  raise notice 'PASS  G1 gửi kê khai mới'; exception when others then raise notice 'FAIL  G1 gửi kê khai: %', sqlerrm; end $$;
do $$ begin insert into app_data values ('declarations','KK-11','{"ownerId":"00000000-0000-0000-0000-000000000001","status":"da_xac_nhan","review":{}}','{00000000-0000-0000-0000-000000000001}');
  raise notice 'FAIL  G1 tự gửi kê khai ở trạng thái đã xác nhận'; exception when others then raise notice 'PASS  G1 không tự gửi kê khai đã xác nhận'; end $$;
do $$ begin insert into app_data values ('declarations','KK-12','{"ownerId":"00000000-0000-0000-0000-000000000002","status":"cho_kiem_tra"}','{00000000-0000-0000-0000-000000000001}');
  raise notice 'FAIL  G1 kê khai hộ người khác'; exception when others then raise notice 'PASS  G1 không kê khai hộ người khác'; end $$;
do $$ begin insert into app_data values ('declarations','KK-13','{"ownerId":"00000000-0000-0000-0000-000000000001","status":"cho_kiem_tra","review":{"amount":30000000}}','{00000000-0000-0000-0000-000000000001}');
  raise notice 'FAIL  G1 tự ghi mức hỗ trợ'; exception when others then raise notice 'PASS  G1 không tự ghi mức hỗ trợ'; end $$;
do $$ begin insert into app_data values ('declarations','KK-14','{"ownerId":"00000000-0000-0000-0000-000000000001","status":"cho_kiem_tra"}','{00000000-0000-0000-0000-000000000001,00000000-0000-0000-0000-000000000002}');
  raise notice 'FAIL  G1 thêm người khác vào người xem'; exception when others then raise notice 'PASS  G1 không thêm người khác vào người xem'; end $$;
-- sửa kiểu supabase-js upsert (insert ... on conflict do update)
do $$ begin insert into app_data (collection,id,data,readers) values ('declarations','KK-10','{"id":"KK-10","ownerId":"00000000-0000-0000-0000-000000000001","status":"cho_kiem_tra","review":{},"title":"B"}','{00000000-0000-0000-0000-000000000001}')
  on conflict (collection,id) do update set data = excluded.data, readers = excluded.readers;
  raise notice 'PASS  G1 sửa kê khai đang chờ kiểm tra (upsert)'; exception when others then raise notice 'FAIL  G1 sửa kê khai (upsert): %', sqlerrm; end $$;
do $$ begin update app_data set data = data || '{"status":"da_xac_nhan"}' where id='KK-1'; raise notice 'FAIL  G1 tự xác nhận kê khai';
  exception when others then raise notice 'PASS  G1 không tự xác nhận kê khai'; end $$;
do $$ begin update app_data set data = jsonb_set(data, '{review}', '{"amount":1}') where id='KK-1'; raise notice 'FAIL  G1 tự sửa kết quả kiểm tra';
  exception when others then raise notice 'PASS  G1 không tự sửa kết quả kiểm tra'; end $$;
do $$ begin update app_data set data = data || '{"title":"Z"}' where id='KK-3'; raise notice 'FAIL  G1 sửa kê khai đang được kiểm tra';
  exception when others then raise notice 'PASS  G1 không sửa được kê khai đang được kiểm tra'; end $$;
update app_data set data = data || '{"title":"hack"}' where id='KK-2';
do $$ begin update app_data set data = data || '{"status":"da_rut"}' where id='KK-1'; raise notice 'PASS  G1 rút kê khai đang chờ kiểm tra';
  exception when others then raise notice 'FAIL  G1 rút kê khai: %', sqlerrm; end $$;
reset role;
select pg_temp.t('G1 không sửa được kê khai của G2', (select data->>'title' from app_data where id='KK-2') is null);
select pg_temp.t('Kê khai KK-10 đã sửa, KK-1 đã rút', (select data->>'title' from app_data where id='KK-10') = 'B' and (select data->>'status' from app_data where id='KK-1') = 'da_rut');

-- ===== Cấp mã tự động =====
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select pg_temp.t('next_code tính cả dòng người gọi không xem được', public.next_code('KK-') = 'KK-011');
select pg_temp.t('next_code lần sau tăng tiếp', public.next_code('KK-') = 'KK-012');
select pg_temp.t('next_code cho hồ sơ (HS-1..HS-3 đã có)', public.next_code('HS-') = 'HS-004');
do $$ begin perform public.next_code('XX-'); raise notice 'FAIL  next_code nhận tiền tố lạ';
  exception when others then raise notice 'PASS  next_code từ chối tiền tố lạ'; end $$;
do $$ begin perform 1 from app_counters; raise notice 'FAIL  người dùng đọc thẳng bảng đếm';
  exception when others then raise notice 'PASS  người dùng không đọc thẳng bảng đếm'; end $$;
reset role;
insert into auth.users (id, email) values ('00000000-0000-0000-0000-00000000000e', 'new@t.vn');
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000e',false);
do $$ begin perform public.next_code('KK-'); raise notice 'FAIL  tài khoản chờ duyệt lấy được mã';
  exception when others then raise notice 'PASS  tài khoản chờ duyệt không lấy được mã'; end $$;
reset role; set role anon; select set_config('request.jwt.claim.sub','',false);
do $$ begin perform public.next_code('KK-'); raise notice 'FAIL  khách lấy được mã';
  exception when others then raise notice 'PASS  khách không lấy được mã'; end $$;
select pg_temp.t('Khách không thấy kê khai', (select count(*) from app_data where collection='declarations') = 0);

-- ===== G2 bổ sung theo yêu cầu =====
reset role; set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$ begin update app_data set data = data || '{"status":"cho_kiem_tra","note":"Đã bổ sung"}' where id='KK-2'; raise notice 'PASS  G2 gửi lại kê khai sau khi bổ sung';
  exception when others then raise notice 'FAIL  G2 gửi lại kê khai: %', sqlerrm; end $$;

-- ===== Lãnh đạo, điều phối =====
reset role; set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000d',false);
select pg_temp.t('Lãnh đạo xem mọi kê khai', (select count(*) from app_data where collection='declarations') = 4);
update app_data set data = data || '{"status":"da_xac_nhan"}' where collection='declarations';
reset role; select pg_temp.t('Lãnh đạo không sửa kê khai', not exists (select 1 from app_data where collection='declarations' and data->>'status' = 'da_xac_nhan'));
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000c',false);
select pg_temp.t('Điều phối không xem kê khai của người khác', (select count(*) from app_data where collection='declarations') = 0);

-- ===== Quản trị A: kiểm tra, xác nhận, yêu cầu bổ sung, từ chối =====
reset role; set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000a',false);
select pg_temp.t('Quản trị xem mọi kê khai', (select count(*) from app_data where collection='declarations') = 4);
do $$ begin
  update app_data set data = data || '{"status":"dang_kiem_tra","review":{"checkerId":"00000000-0000-0000-0000-00000000000a"}}' where id='KK-10';
  update app_data set data = data || '{"status":"can_bo_sung","review":{"requestNote":"Thiếu ảnh"}}' where id='KK-2';
  update app_data set data = data || '{"status":"da_xac_nhan","review":{"verifiedQ":"Q1","amount":30000000}}' where id='KK-3';
  raise notice 'PASS  Quản trị nhận kiểm tra, yêu cầu bổ sung, xác nhận';
  exception when others then raise notice 'FAIL  Quản trị xử lý kê khai: %', sqlerrm; end $$;
reset role;
select pg_temp.t('Mức hỗ trợ đã ghi', (select (data->'review'->>'amount')::int from app_data where id='KK-3') = 30000000);
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$ begin update app_data set data = data || '{"title":"C"}' where id='KK-10'; raise notice 'FAIL  G1 sửa kê khai sau khi quản trị đã nhận kiểm tra';
  exception when others then raise notice 'PASS  G1 không sửa kê khai sau khi quản trị đã nhận kiểm tra'; end $$;

-- ===== Kho ảnh minh chứng (Storage) =====
reset role;
select pg_temp.t('Bucket minh-chung riêng tư, giới hạn 10 MB', (select not public and file_size_limit = 10485760 from storage.buckets where id='minh-chung'));
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$ begin insert into storage.objects (bucket_id, name) values ('minh-chung', '00000000-0000-0000-0000-000000000001/a.jpg'); raise notice 'PASS  G1 tải ảnh vào thư mục của mình';
  exception when others then raise notice 'FAIL  G1 tải ảnh: %', sqlerrm; end $$;
do $$ begin insert into storage.objects (bucket_id, name) values ('minh-chung', '00000000-0000-0000-0000-000000000002/x.jpg'); raise notice 'FAIL  G1 tải ảnh vào thư mục người khác';
  exception when others then raise notice 'PASS  G1 không tải ảnh vào thư mục người khác'; end $$;
do $$ begin insert into storage.objects (bucket_id, name) values ('khac', '00000000-0000-0000-0000-000000000001/x.jpg'); raise notice 'FAIL  G1 tải vào bucket khác';
  exception when others then raise notice 'PASS  G1 không tải vào bucket khác'; end $$;
reset role; set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
insert into storage.objects (bucket_id, name) values ('minh-chung', '00000000-0000-0000-0000-000000000002/b.jpg');
select pg_temp.t('G2 chỉ thấy ảnh của mình', (select string_agg(name, ',') from storage.objects) = '00000000-0000-0000-0000-000000000002/b.jpg');
delete from storage.objects where name like '00000000-0000-0000-0000-000000000001/%';
reset role; select pg_temp.t('G2 không xóa được ảnh của G1', (select count(*) from storage.objects) = 2);
set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000d',false);
select pg_temp.t('Lãnh đạo xem mọi ảnh minh chứng', (select count(*) from storage.objects) = 2);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000c',false);
select pg_temp.t('Điều phối không xem ảnh minh chứng của người khác', (select count(*) from storage.objects) = 0);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000a',false);
select pg_temp.t('Quản trị xem mọi ảnh minh chứng', (select count(*) from storage.objects) = 2);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
delete from storage.objects where name = '00000000-0000-0000-0000-000000000001/a.jpg';
reset role; select pg_temp.t('G1 xóa được ảnh của mình', (select count(*) from storage.objects) = 1);
