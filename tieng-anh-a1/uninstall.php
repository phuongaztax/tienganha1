<?php
// Chạy khi xóa plugin: dọn cài đặt và tiến độ học viên.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
delete_option( 'ta1_settings' );
foreach ( array( 'ta1_state', 'ta1_xp', 'ta1_week', 'ta1_weekxp', 'ta1_streak', 'ta1_updated', 'ta1_tutor_day' ) as $k ) {
	delete_metadata( 'user', 0, $k, '', true );
}
