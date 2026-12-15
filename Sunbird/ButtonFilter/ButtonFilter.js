// @description Hides individual buttons completely: title bar, server list, channel header, chat bar, user panel, voice call screen and more.
// @version 1.0.0
// @author yBO
// @platform desktop
"use strict";

(() => {
	const { settings, ui, log, themes } = phoenix;

	//`css`: element rules (Phoenix has no DOM). `hide`: phoenix.ui.hide, for buttons without an element ID
	const CATEGORIES = [
		["Top Bar", [
			["back", "Back", { css: ["#title-bar #nav-back"] }],
			["forward", "Forward", { css: ["#title-bar #nav-forward"] }],
			["inbox", "Inbox", { css: ["#title-bar #inbox"] }],
			["bugReporter", "Bug Reporter", { css: ["#title-bar #bug-reporter"] }],
			["devtools", "DevTools", { css: ["#title-bar #devtools"] }]
		]],
		["Server List", [
			["discover", "Discover", { css: ["#rail-list > #rail-discover"] }],
			["addServer", "Add a Server", { css: ["#rail-list > #rail-add"] }]
		]],
		["Channel List", [
			["invite", "Invite to Server", { css: ["#guild-header-row #guild-header-invite"] }],
			["boostBadge", "Server Boost Badge", { css: ["#guild-header-row #guild-header-badge-tip"] }],
			["boostGoal", "Boost Goal", { css: ["#channels #boost-goal"] }],
			["channelInvite", "Create Invite (on channel hover)", { css: ["#channels #ch-inv"] }],
			["channelEdit", "Edit Channel (on channel hover)", { css: ["#channels #ch-edit"] }],
			["channelChat", "Open Chat (on voice channel hover)", { css: ["#channels #ch-chat"] }]
		]],
		["Direct Messages List", [
			["nitro", "Nitro Home", { hide: "dm.nitro" }],
			["shop", "Shop", { hide: "dm.shop" }],
			["quests", "Quests", { hide: "dm.quests" }]
		]],
		["Voice Connected Panel (bottom left)", [
			["voiceNoise", "Noise Suppression", { css: ["#rtc-panel #rtc-noise"] }],
			["voiceDisconnect", "Disconnect", { css: ["#rtc-panel #rtc-disconnect"] }],
			["voiceCamera", "Camera", { css: ["#rtc-panel #rtc-camera", "#rtc-panel #rtc-camera-tip"] }],
			["voiceScreenShare", "Share Your Screen", { css: ["#rtc-panel #rtc-stream", "#rtc-panel #rtc-stream-tip"] }],
			["voiceActivity", "Start an Activity", { css: ["#rtc-panel #rtc-activities", "#rtc-panel #rtc-activities-tip"] }],
			["voiceSoundboard", "Soundboard", { css: ["#rtc-panel #rtc-soundboard"] }]
		]],
		["Game Panel (bottom left)", [
			["goLive", "Stream Game", { css: ["#activity-panel #activity-panel-go-live"] }]
		]],
		["User Panel (bottom left)", [
			["mute", "Mute", { css: ["#account-row #mute-button"] }],
			["muteMenu", "Mute: Options Arrow", { css: ["#account-row #mute-chevron"] }],
			["deafen", "Deafen", { css: ["#account-row #deafen-button"] }],
			["deafenMenu", "Deafen: Options Arrow", { css: ["#account-row #deafen-chevron"] }],
			["settings", "User Settings", { css: ["#account-row #settings"] }]
		]],
		["Channel Header", [
			["threads", "Threads", { css: ["#channel-header #tb-threads"] }],
			["notifications", "Notification Settings", { css: ["#channel-header #tb-bell"] }],
			["pins", "Pinned Messages", { css: ["#channel-header #tb-pins"] }],
			["members", "Member List", { css: ["#channel-header #tb-members"] }],
			["calls", "Start Voice/Video Call (DMs)", { hide: "dm.call" }],
			["showChat", "Show Chat (voice channels)", { css: ["#call-show-chat"] }]
		]],
		["Chat Bar", [
			["attach", "Upload a File", { css: ["#composer-area #attach"] }],
			["gift", "Send a Gift", { hide: "composer.gift" }],
			["gif", "GIF", { css: ["#composer-area #gif-favorited-tip"] }],
			["sticker", "Sticker", { css: ["#composer-area #sticker"] }],
			["emoji", "Emoji", { css: ["#composer-area #emoji-tooltip"] }],
			["apps", "Apps", { css: ["#composer-area #apps"] }]
		]],
		["Messages", [
			["addReaction", "Add Reaction (next to reactions)", { css: ["#chat-rows #reaction-add-*"] }]
		]],
		["Voice Call Screen", [
			["callMic", "Mute", { css: ["#call-tray-controls #call-mute"] }],
			["callMicMenu", "Mute: Options Arrow", { css: ["#call-tray-controls #call-mute-caret"] }],
			["callCamera", "Camera", { css: ["#call-tray-controls #call-camera"] }],
			["callCameraMenu", "Camera: Options Arrow", { css: ["#call-tray-controls #call-camera-caret"] }],
			["callScreenShare", "Share Your Screen", { css: ["#call-tray-controls #call-stream"] }],
			["callActivity", "Start an Activity", { css: ["#call-tray-controls #call-activities-container"] }],
			["callSoundboard", "Soundboard", { css: ["#call-tray-controls #call-soundboard-hover"] }],
			["callMore", "More Options", { css: ["#call-tray-controls #call-more"] }],
			["callDisconnect", "Disconnect", { css: ["#call-tray-controls #call-disconnect"] }],
			["callInvite", "Invite to Voice", { css: ["#call-tray-controls #call-invite"] }],
			["callPopout", "Pop Out", { css: ["#call-tray-controls #call-popout-window"] }],
			["callFullscreen", "Full Screen", { css: ["#call-tray-controls #call-fullscreen"] }],
			["callTileActivity", "Choose an Activity (tile)", { css: ["#video-grid #vc-tile-activity-entry-point"] }]
		]],
		["Profiles and Account Menu", [
			["profileShop", "Shop (profiles)", { css: ["#prof-shop"] }],
			["orbs", "Orbs (account menu)", { css: ["#account-orbs-list-item"] }],
			["clips", "Clips (account menu)", { css: ["#account-clips-list-item"] }]
		]]
	];

	//Hidden when all of their buttons are, so no empty space is left
	const GROUPS = [
		[["mute", "muteMenu"], "#account-row #account-input-pair"],
		[["deafen", "deafenMenu"], "#account-row #account-output-pair"],
		[["callCamera", "callCameraMenu"], "#call-tray-controls #call-camera-pair"]
	];

	const BUTTONS = CATEGORIES.flatMap(([, buttons]) => buttons.map(([key, , how]) => ({ key, ...how })));

	const schema = {
		intro: {
			type: "notice",
			title: "Switch a button off to hide it completely.",
			description: "Buttons with an element ID are hidden with element rules, which Sunbird shows as a theme. While a .theme.css theme is selected, only Nitro Home, Shop, Quests, the DM call buttons and the gift button can be hidden."
		}
	};
	CATEGORIES.forEach(([name, buttons], i) => {
		schema["category" + i] = { type: "notice", title: name };
		for (const [key, title] of buttons) schema[key] = { type: "switch", title, default: true, onChange: sync };
	});
	schema.custom = {
		type: "text",
		title: "Custom Element IDs",
		description: "One element ID per line, as the Elements tab in Sunbird's DevTools shows it (e.g. tb-pins). Each one is hidden wherever it appears.",
		multiline: true,
		default: "",
		onChange: sync
	};

	const values = settings.define(schema),
		held = new Map();
	let applied = false;

	function isHidden(key) {
		return values[key] === false;
	}

	function customSelectors() {
		const selectors = [];
		for (const raw of values.custom.split("\n")) {
			const line = raw.trim();
			if (!line) continue;
			if (/^[\w*-]+$/.test(line)) selectors.push("#" + line);
			else if (/^#[\w*#> -]+$/.test(line)) selectors.push(line);
			else log.warn(`Not an element ID: ${line}`);
		}
		return selectors;
	}

	function themeSelected() {
		try {
			return themes.list().some(theme => theme.active);
		}
		catch {
			return false;
		}
	}

	function syncHolds() {
		for (const { key, hide } of BUTTONS) {
			if (!hide) continue;
			if (isHidden(key) && !held.has(key)) held.set(key, ui.hide(hide));
			else if (!isHidden(key) && held.has(key)) {
				held.get(key)();
				held.delete(key);
			}
		}
	}

	//One rule per selector, so a selector Phoenix rejects doesn't drop the others
	function syncRules() {
		if (!themes || !themes.supported()) return;
		const selectors = BUTTONS.filter(button => button.css && isHidden(button.key)).flatMap(button => button.css);
		for (const [keys, selector] of GROUPS) if (keys.every(isHidden)) selectors.push(selector);
		selectors.push(...customSelectors());

		if (!selectors.length) {
			if (applied) themes.clear();
			applied = false;
			return;
		}
		//Setting CSS replaces the selected theme and forgets it, so leave a selected theme alone
		if (themeSelected()) {
			applied = false;
			log.warn("A theme is selected, so buttons are not hidden with element rules.");
			return;
		}
		applied = themes.setCss(selectors.map(selector => `${selector} { display: none; }`).join("\n"));
		if (!applied) log.warn("Phoenix did not accept the element rules.");
	}

	function sync() {
		syncHolds();
		syncRules();
	}

	phoenix.onUnload(() => {
		for (const release of held.values()) release();
		held.clear();
	});

	sync();
})();
