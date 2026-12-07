<?php
/**
 * Plugin Name:       Tiếng Anh A1 – Học tiếng Anh có giọng đọc AI
 * Description:       Ứng dụng học tiếng Anh A1 cho người Việt: hơn 1.000 từ vựng A1, lộ trình 41 ngày, trò chơi, nghe hiểu, chép chính tả, truyện ngắn, luyện phát âm, gia sư AI và bảng xếp hạng. Chèn mã [tieng_anh_a1] vào một trang.
 * Version:           1.2.0
 * Requires at least: 5.8
 * Requires PHP:      7.4
 * Author:            Sunday
 * License:           GPL-2.0-or-later
 * Text Domain:       tieng-anh-a1
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TA1_VERSION', '1.2.0' );
define( 'TA1_URL', plugin_dir_url( __FILE__ ) );
define( 'TA1_OPT', 'ta1_settings' );

/* ------------------------------------------------------------------ */
/* Cài đặt                                                            */
/* ------------------------------------------------------------------ */

function ta1_settings() {
	$defaults = array(
		'title'       => 'Tiếng Anh mỗi ngày',
		'api_key'     => '',
		'model'       => 'claude-haiku-4-5',
		'daily_limit' => 30,
	);
	$saved = get_option( TA1_OPT, array() );
	return wp_parse_args( is_array( $saved ) ? $saved : array(), $defaults );
}

add_action( 'admin_menu', function () {
	add_options_page( 'Tiếng Anh A1', 'Tiếng Anh A1', 'manage_options', 'tieng-anh-a1', 'ta1_settings_page' );
} );

add_action( 'admin_init', function () {
	register_setting( 'ta1_group', TA1_OPT, array(
		'type'              => 'array',
		'sanitize_callback' => 'ta1_sanitize_settings',
	) );
} );

function ta1_sanitize_settings( $in ) {
	$old = ta1_settings();
	$out = array();
	$out['title']       = isset( $in['title'] ) ? sanitize_text_field( $in['title'] ) : $old['title'];
	$out['model']       = isset( $in['model'] ) && $in['model'] !== '' ? sanitize_text_field( $in['model'] ) : 'claude-haiku-4-5';
	$out['daily_limit'] = isset( $in['daily_limit'] ) ? max( 0, min( 500, intval( $in['daily_limit'] ) ) ) : 30;
	// Để trống ô khóa API nghĩa là giữ khóa cũ; tick "xóa" để gỡ khóa.
	if ( ! empty( $in['api_key_clear'] ) ) {
		$out['api_key'] = '';
	} elseif ( isset( $in['api_key'] ) && trim( $in['api_key'] ) !== '' ) {
		$out['api_key'] = sanitize_text_field( trim( $in['api_key'] ) );
	} else {
		$out['api_key'] = $old['api_key'];
	}
	return $out;
}

function ta1_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$s         = ta1_settings();
	$can_reg   = (bool) get_option( 'users_can_register' );
	$has_key   = $s['api_key'] !== '';
	?>
	<div class="wrap">
		<h1>Tiếng Anh A1</h1>
		<p>Chèn mã <code>[tieng_anh_a1]</code> vào một trang (nên chọn mẫu trang toàn chiều rộng) để hiện ứng dụng.</p>
		<?php if ( ! $can_reg ) : ?>
			<div class="notice notice-warning inline"><p>Website đang <b>tắt đăng ký thành viên</b>, nên học viên mới không tự tạo được tài khoản. Bật ở <a href="<?php echo esc_url( admin_url( 'options-general.php' ) ); ?>">Cài đặt → Tổng quan → Thành viên: Ai cũng có thể đăng ký</a>, với vai trò mặc định là <i>Subscriber</i>.</p></div>
		<?php endif; ?>
		<form method="post" action="options.php">
			<?php settings_fields( 'ta1_group' ); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><label for="ta1-title">Tên ứng dụng</label></th>
					<td><input id="ta1-title" name="<?php echo esc_attr( TA1_OPT ); ?>[title]" type="text" class="regular-text" value="<?php echo esc_attr( $s['title'] ); ?>"></td>
				</tr>
				<tr>
					<th scope="row"><label for="ta1-key">Khóa API Anthropic (Claude)</label></th>
					<td>
						<input id="ta1-key" name="<?php echo esc_attr( TA1_OPT ); ?>[api_key]" type="password" class="regular-text" autocomplete="off" placeholder="<?php echo $has_key ? 'Đã lưu khóa. Để trống để giữ nguyên.' : 'sk-ant-...'; ?>">
						<?php if ( $has_key ) : ?>
							<label style="margin-left:8px"><input type="checkbox" name="<?php echo esc_attr( TA1_OPT ); ?>[api_key_clear]" value="1"> Xóa khóa</label>
						<?php endif; ?>
						<p class="description">Cần cho tính năng Gia sư AI. Tạo khóa tại console.anthropic.com. Khóa chỉ lưu trên máy chủ, không gửi xuống trình duyệt học viên. Không có khóa thì các tính năng khác vẫn chạy bình thường.</p>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="ta1-model">Mô hình AI</label></th>
					<td><input id="ta1-model" name="<?php echo esc_attr( TA1_OPT ); ?>[model]" type="text" class="regular-text" value="<?php echo esc_attr( $s['model'] ); ?>">
						<p class="description">Mặc định <code>claude-haiku-4-5</code> (nhanh, rẻ). Có thể đổi sang tên mô hình khác trong tài khoản Anthropic của bạn.</p></td>
				</tr>
				<tr>
					<th scope="row"><label for="ta1-limit">Giới hạn tin nhắn / học viên / ngày</label></th>
					<td><input id="ta1-limit" name="<?php echo esc_attr( TA1_OPT ); ?>[daily_limit]" type="number" min="0" max="500" value="<?php echo esc_attr( $s['daily_limit'] ); ?>">
						<p class="description">Giúp kiểm soát chi phí API. Đặt 0 để tắt gia sư AI.</p></td>
				</tr>
			</table>
			<?php submit_button( 'Lưu cài đặt' ); ?>
		</form>
		<h2>Thống kê nhanh</h2>
		<?php
		$learners = new WP_User_Query( array( 'meta_key' => 'ta1_xp', 'meta_compare' => 'EXISTS', 'count_total' => true, 'number' => 1, 'fields' => 'ID' ) );
		?>
		<p>Số học viên đã có tiến độ: <b><?php echo intval( $learners->get_total() ); ?></b></p>
	</div>
	<?php
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), function ( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=tieng-anh-a1' ) ) . '">Cài đặt</a>' );
	return $links;
} );

/* ------------------------------------------------------------------ */
/* Shortcode                                                          */
/* ------------------------------------------------------------------ */

add_shortcode( 'tieng_anh_a1', 'ta1_shortcode' );

function ta1_shortcode() {
	$s    = ta1_settings();
	$back = get_permalink() ? get_permalink() : home_url( '/' );
	$user = wp_get_current_user();
	$cfg  = array(
		'rest'        => esc_url_raw( rest_url( 'ta1/v1/' ) ),
		'nonce'       => wp_create_nonce( 'wp_rest' ),
		'loggedIn'    => is_user_logged_in(),
		'userId'      => $user->ID ? (int) $user->ID : null,
		'userName'    => $user->ID ? $user->display_name : '',
		'avatar'      => $user->ID ? get_avatar_url( $user->ID, array( 'size' => 48 ) ) : '',
		'loginUrl'    => wp_login_url( $back ),
		'registerUrl' => get_option( 'users_can_register' ) ? wp_registration_url() : '',
		'logoutUrl'   => wp_logout_url( $back ),
		'tutor'       => $s['api_key'] !== '' && intval( $s['daily_limit'] ) > 0,
		'title'       => $s['title'],
	);

	wp_enqueue_style( 'ta1-fonts', 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Lexend:wght@500;600;700&family=Noto+Sans:wght@400&family=Noto+Color+Emoji&display=swap', array(), null );
	wp_enqueue_style( 'ta1-app', TA1_URL . 'assets/app.css', array(), TA1_VERSION );

	$files = array(
		'ta1-vocab-1'  => 'assets/data/vocab-1.js',
		'ta1-vocab-2'  => 'assets/data/vocab-2.js',
		'ta1-vocab-3'  => 'assets/data/vocab-3.js',
		'ta1-content'  => 'assets/data/content.js',
		'ta1-images'   => 'assets/data/images.js',
		'ta1-core'     => 'assets/js/core.js',
		'ta1-learn'    => 'assets/js/views-learn.js',
		'ta1-play'     => 'assets/js/views-play.js',
		'ta1-social'   => 'assets/js/views-social.js',
	);
	$prev = array();
	foreach ( $files as $handle => $path ) {
		wp_enqueue_script( $handle, TA1_URL . $path, $prev, TA1_VERSION, true );
		$prev = array( $handle );
	}
	wp_add_inline_script( 'ta1-vocab-1', 'window.TA1 = ' . wp_json_encode( $cfg ) . ';', 'before' );

	return '<div id="ta1-app" class="ta1"><noscript>Hãy bật JavaScript để dùng ứng dụng học tiếng Anh.</noscript></div>';
}

/* ------------------------------------------------------------------ */
/* REST API                                                           */
/* ------------------------------------------------------------------ */

add_action( 'rest_api_init', function () {
	$logged = function () {
		return is_user_logged_in();
	};
	register_rest_route( 'ta1/v1', '/progress', array(
		array( 'methods' => 'GET', 'callback' => 'ta1_get_progress', 'permission_callback' => $logged ),
		array( 'methods' => 'POST', 'callback' => 'ta1_save_progress', 'permission_callback' => $logged ),
	) );
	register_rest_route( 'ta1/v1', '/leaderboard', array(
		'methods'             => 'GET',
		'callback'            => 'ta1_leaderboard',
		'permission_callback' => '__return_true',
	) );
	register_rest_route( 'ta1/v1', '/tutor', array(
		'methods'             => 'POST',
		'callback'            => 'ta1_tutor',
		'permission_callback' => $logged,
	) );
} );

function ta1_valid_week( $w ) {
	return is_string( $w ) && preg_match( '/^\d{4}-\d{2}-\d{2}$/', $w ) ? $w : '';
}

function ta1_get_progress() {
	$raw = get_user_meta( get_current_user_id(), 'ta1_state', true );
	$st  = $raw ? json_decode( $raw, true ) : null;
	return rest_ensure_response( array( 'state' => $st ) );
}

function ta1_save_progress( WP_REST_Request $req ) {
	$uid   = get_current_user_id();
	$state = $req->get_param( 'state' );
	if ( ! is_array( $state ) ) {
		return new WP_Error( 'ta1_bad', 'Dữ liệu tiến độ không hợp lệ.', array( 'status' => 400 ) );
	}
	$json = wp_json_encode( $state );
	if ( strlen( $json ) > 300000 ) {
		return new WP_Error( 'ta1_big', 'Dữ liệu tiến độ quá lớn.', array( 'status' => 413 ) );
	}
	$old_xp = intval( get_user_meta( $uid, 'ta1_xp', true ) );
	$xp     = max( 0, intval( $req->get_param( 'xp' ) ) );
	// Chặn điểm tăng bất thường trong một lần lưu (chống gian lận đơn giản).
	if ( $xp > $old_xp + 5000 ) {
		$xp = $old_xp + 5000;
	}
	$week_xp = max( 0, min( $xp, intval( $req->get_param( 'weekXp' ) ) ) );
	$streak  = max( 0, min( 3650, intval( $req->get_param( 'streak' ) ) ) );

	update_user_meta( $uid, 'ta1_state', wp_slash( $json ) );
	update_user_meta( $uid, 'ta1_xp', $xp );
	update_user_meta( $uid, 'ta1_week', ta1_valid_week( $req->get_param( 'week' ) ) );
	update_user_meta( $uid, 'ta1_weekxp', $week_xp );
	update_user_meta( $uid, 'ta1_streak', $streak );
	update_user_meta( $uid, 'ta1_updated', time() );
	return rest_ensure_response( array( 'ok' => true, 'xp' => $xp ) );
}

function ta1_leaderboard( WP_REST_Request $req ) {
	$period = $req->get_param( 'period' ) === 'all' ? 'all' : 'week';
	$week   = ta1_valid_week( $req->get_param( 'week' ) );
	$args   = array(
		'number'   => 50,
		'orderby'  => 'meta_value_num',
		'order'    => 'DESC',
		'meta_key' => $period === 'all' ? 'ta1_xp' : 'ta1_weekxp',
		'fields'   => array( 'ID', 'display_name' ),
	);
	if ( $period === 'week' ) {
		$args['meta_query'] = array( array( 'key' => 'ta1_week', 'value' => $week ) );
	}
	$users = get_users( $args );
	$me    = get_current_user_id();
	$rows  = array();
	foreach ( $users as $u ) {
		$score = intval( get_user_meta( $u->ID, $period === 'all' ? 'ta1_xp' : 'ta1_weekxp', true ) );
		if ( $score <= 0 ) {
			continue;
		}
		$rows[] = array(
			'name'   => $u->display_name,
			'avatar' => get_avatar_url( $u->ID, array( 'size' => 72 ) ),
			'score'  => $score,
			'streak' => intval( get_user_meta( $u->ID, 'ta1_streak', true ) ),
			'me'     => $me && (int) $u->ID === (int) $me,
		);
	}
	$mine = null;
	if ( $me ) {
		$my_score = intval( get_user_meta( $me, $period === 'all' ? 'ta1_xp' : 'ta1_weekxp', true ) );
		if ( $period === 'week' && get_user_meta( $me, 'ta1_week', true ) !== $week ) {
			$my_score = 0;
		}
		if ( $my_score > 0 ) {
			$q = array(
				'number'      => 1,
				'count_total' => true,
				'fields'      => 'ID',
				'meta_query'  => array(
					array( 'key' => $period === 'all' ? 'ta1_xp' : 'ta1_weekxp', 'value' => $my_score, 'compare' => '>', 'type' => 'NUMERIC' ),
				),
			);
			if ( $period === 'week' ) {
				$q['meta_query'][] = array( 'key' => 'ta1_week', 'value' => $week );
			}
			$uq   = new WP_User_Query( $q );
			$mine = array( 'rank' => intval( $uq->get_total() ) + 1, 'score' => $my_score );
		}
	}
	return rest_ensure_response( array( 'rows' => $rows, 'me' => $mine ) );
}

function ta1_tutor( WP_REST_Request $req ) {
	$s     = ta1_settings();
	$limit = intval( $s['daily_limit'] );
	if ( $s['api_key'] === '' || $limit <= 0 ) {
		return new WP_Error( 'ta1_off', 'Gia sư AI chưa được bật.', array( 'status' => 503 ) );
	}
	$uid   = get_current_user_id();
	$today = current_time( 'Y-m-d' );
	$used  = get_user_meta( $uid, 'ta1_tutor_day', true );
	$count = ( is_array( $used ) && isset( $used['d'] ) && $used['d'] === $today ) ? intval( $used['n'] ) : 0;
	if ( $count >= $limit ) {
		return new WP_Error( 'ta1_limit', 'Bạn đã dùng hết lượt chat hôm nay.', array( 'status' => 429 ) );
	}

	$scenario = sanitize_text_field( (string) $req->get_param( 'scenario' ) );
	$scenario = mb_substr( $scenario, 0, 200 );
	$in       = $req->get_param( 'messages' );
	$messages = array();
	if ( is_array( $in ) ) {
		foreach ( array_slice( $in, -12 ) as $m ) {
			if ( ! is_array( $m ) || ! isset( $m['role'], $m['content'] ) ) {
				continue;
			}
			$role = $m['role'] === 'assistant' ? 'assistant' : 'user';
			$text = trim( mb_substr( wp_strip_all_tags( (string) $m['content'] ), 0, 800 ) );
			if ( $text === '' ) {
				continue;
			}
			$n = count( $messages );
			if ( $n && $messages[ $n - 1 ]['role'] === $role ) {
				$messages[ $n - 1 ]['content'] .= "\n" . $text;
			} else {
				$messages[] = array( 'role' => $role, 'content' => $text );
			}
		}
	}
	if ( ! $messages || $messages[0]['role'] !== 'user' ) {
		array_unshift( $messages, array( 'role' => 'user', 'content' => 'Hi! Please start our conversation.' ) );
	}

	$system = "You are a warm, patient English tutor for Vietnamese adults at CEFR level A1 (complete beginners).\n"
		. 'Conversation topic: ' . ( $scenario ? $scenario : 'free chat about daily life' ) . ".\n"
		. "Rules:\n"
		. "1. Write your English reply first: at most 3 short sentences, using only very simple A1 words and present simple tense. End with ONE easy question so the learner keeps talking.\n"
		. "2. Then write a line containing only ---\n"
		. "3. Under that line write in Vietnamese, at most 3 short lines: if the learner's last message had mistakes, start with 'Sửa lỗi:' and give the corrected English sentence plus a one-line explanation. If there were no mistakes, praise briefly and teach one useful word or phrase with its meaning. If the learner wrote in Vietnamese, show how to say it in English.\n"
		. "4. In role-plays, stay in your role. Keep everything friendly and appropriate for learners. Never use markdown formatting.";

	$res = wp_remote_post( 'https://api.anthropic.com/v1/messages', array(
		'timeout' => 30,
		'headers' => array(
			'x-api-key'         => $s['api_key'],
			'anthropic-version' => '2023-06-01',
			'content-type'      => 'application/json',
		),
		'body'    => wp_json_encode( array(
			'model'      => $s['model'],
			'max_tokens' => 400,
			'system'     => $system,
			'messages'   => $messages,
		) ),
	) );
	if ( is_wp_error( $res ) ) {
		return new WP_Error( 'ta1_net', 'Không kết nối được tới dịch vụ AI.', array( 'status' => 502 ) );
	}
	$code = wp_remote_retrieve_response_code( $res );
	$body = json_decode( wp_remote_retrieve_body( $res ), true );
	if ( $code !== 200 || empty( $body['content'] ) ) {
		$msg = isset( $body['error']['message'] ) ? $body['error']['message'] : 'Lỗi ' . $code;
		if ( current_user_can( 'manage_options' ) ) {
			return new WP_Error( 'ta1_api', 'Dịch vụ AI báo lỗi: ' . $msg, array( 'status' => 502 ) );
		}
		return new WP_Error( 'ta1_api', 'Gia sư AI đang bận, bạn thử lại sau nhé.', array( 'status' => 502 ) );
	}
	$reply = '';
	foreach ( $body['content'] as $block ) {
		if ( isset( $block['type'] ) && $block['type'] === 'text' ) {
			$reply .= $block['text'];
		}
	}
	update_user_meta( $uid, 'ta1_tutor_day', array( 'd' => $today, 'n' => $count + 1 ) );
	return rest_ensure_response( array( 'reply' => trim( $reply ), 'remaining' => max( 0, $limit - $count - 1 ) ) );
}
