// 홈 화면에 추가한 웹 게임은 새로고침이 없어 예전 버전이 계속 보임.
// 켤 때와 다시 열 때 version.txt 를 물어보고, 새 빌드가 있으면 새 주소로 다시 엶. 저장은 주소의 ?v= 와 상관없이 그대로 남음
(function () {
	const BUILD = '7ff2604b4';
	const load = window.fetch.bind(window);
	let next = '';
	let shownAt = Date.now();

	// 게임 파일은 받아 둔 것이 서버와 같은지 늘 확인하고, 같으면 다시 받지 않음
	window.fetch = function (url, options) {
		if (typeof url === 'string' && /(^|\/)index\.(pck|wasm)$/.test(url)) {
			options = Object.assign({}, options, { cache: 'no-cache' });
		}
		return load(url, options);
	};

	function check() {
		load('version.txt?t=' + Date.now(), { cache: 'no-store' })
			.then((reply) => (reply.ok ? reply.text() : ''))
			.then((text) => {
				const found = text.trim();
				// 이미 그 주소로 열었는데도 예전 페이지면 되풀이하지 않음
				const tried = new URLSearchParams(location.search).get('v') === found;
				next = /^[0-9a-z]{4,40}$/.test(found) && found !== BUILD && !tried ? found : '';
				if (next && !window.gameReady) {
					window.openNewBuild(); // 아직 불러오는 중이라 잃을 것이 없음
				}
			})
			.catch(() => {}); // 인터넷이 끊겼으면 있는 것으로 계속함
	}

	window.openNewBuild = () => location.replace(location.pathname + '?v=' + next);
	// 0 없음, 1 시작 화면에서만, 2 방금 다시 열었으므로 저장되는 화면이면 바로
	window.newBuildState = () => (!next ? 0 : Date.now() - shownAt < 10000 ? 2 : 1);
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') {
			shownAt = Date.now();
			check();
		}
	});
	check();
}());
