
const SUPABASE_URL =
    "https://nnbvfxrvxgjpumrvjhyb.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_CcIbyoOUtw3S0xdhQyh0Og_DkhhyF2A";



const ADMIN_USER_ID =
    "cea7a536-4264-4c2f-b6f5-a03a51163e1c";


const IMAGE_BUCKET =
    "texture-images";

const FILE_BUCKET =
    "texture-files";



const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );


const ITEMS_PER_PAGE = 18;

const SIGNED_URL_EXPIRES =
    600;

const translations = {
    ja: {
        siteTitle: "Rain Texture",
        metaDescription: "Minecraft用テクスチャ・リソースパック配布サイト",
        homeLabel: "Rain Texture ホーム",
        languageToggleAria: "英語に切り替え",
        visitorStatsTitle: "管理者専用のサイト訪問数",
        refreshVisitorStats: "訪問数を更新",
        visits: "訪問",
        previous: "前へ",
        next: "次へ",
        postHeading: "テクスチャを投稿",
        postNav: "投稿",
        logout: "ログアウト",
        postDescription: "RainがテクスチャをPOSTして、みんなに共有する...",
        checkingAdmin: "管理者確認中...",
        textureNameLabel: "テクスチャ名",
        textureNamePlaceholder: "例：Rain PvP Pack",
        descriptionLabel: "説明",
        descriptionPlaceholder: "テクスチャの説明を書いてください。",
        versionLabel: "バージョン",
        versionPlaceholder: "例：1.0.0",
        previewImageLabel: "プレビュー画像",
        textureFileLabel: "テクスチャファイル",
        postSubmit: "投稿する",
        close: "閉じる",
        download: "ダウンロード",
        loginHeading: "管理者ログイン",
        loginDescription: "Rain Texture管理者専用ログイン",
        emailLabel: "メールアドレス",
        emailPlaceholder: "管理者メールアドレス",
        passwordLabel: "パスワード",
        passwordPlaceholder: "パスワード",
        loginSubmit: "ログイン",
        termsTitle: "利用規約",
        privacyTitle: "プライバシーポリシー",
        loading: "読み込み中",
        loadingTextures: "テクスチャを読み込んでいます。",
        loadFailed: "テクスチャを読み込めませんでした",
        databaseCheck: "SupabaseのDatabase設定を確認してください。",
        noTextures: "公開中のテクスチャはありません",
        unexpectedError: "エラーが発生しました",
        consoleCheck: "ブラウザのコンソールを確認してください。",
        downloadCount: "ダウンロード",
        edit: "編集",
        delete: "削除",
        preparing: "準備中...",
        downloadAgain: "もう一度ダウンロード",
        downloadFailed: "ダウンロードに失敗しました。",
        adminOnlyPost: "管理者のみ投稿できます。",
        adminLoginRequired: "管理者としてログインしてください。",
        postFormCheck: "投稿フォームの設定を確認してください。",
        nameRequired: "テクスチャ名を入力してください。",
        versionRequired: "バージョンを入力してください。",
        imageRequired: "プレビュー画像を選択してください。",
        fileRequired: "テクスチャファイルを選択してください。",
        postSuccess: "テクスチャを投稿しました！",
        postFailed: "テクスチャの投稿に失敗しました。",
        loginFieldsRequired: "メールアドレスとパスワードを入力してください。",
        loggingIn: "ログインしています...",
        loginFailed: "ログインできませんでした。メールアドレス・パスワードを確認してください。",
        userFailed: "ユーザー情報を取得できませんでした。",
        notAdmin: "このアカウントはRain Textureの管理者ではありません。",
        loginSuccess: "管理者としてログインしました！",
        adminLoggedIn: "ADMINISTRATOR — ログイン中",
        adminArea: "管理者専用エリア",
        statsLoading: "読み込み中...",
        statsFailed: "取得できません（SQL設定を確認）",
        termsAboutTitle: "このサイトについて",
        termsAboutText: "Rain TextureはMinecraft向けのテクスチャ・リソースパックを共有するサイトです。",
        termsUseTitle: "利用について",
        termsUseText: "掲載されているテクスチャは各テクスチャの配布条件に従って利用してください。再配布や改変版の配布については、各テクスチャの作者が定めた条件に従ってください。",
        termsDisclaimerTitle: "免責事項",
        termsDisclaimerText: "当サイトで配布されているファイルの利用によって発生した問題について、サイト運営者は責任を負いません。Minecraft本体やその他サービスについては、それぞれの運営元の規約に従ってください。",
        termsProhibitedTitle: "禁止事項",
        termsProhibitedText: "サイトへの不正アクセス<br>サイトやサーバーへの攻撃<br>他人への迷惑行為<br>違法なファイルのアップロード<br>その他、サイト運営を妨害する行為",
        termsChangesTitle: "規約の変更",
        termsChangesText: "必要に応じて利用規約を変更する場合があります。",
        termsContactTitle: "お問い合わせ",
        termsContactText: "問題や削除依頼などがある場合は、Discordのダイレクトメッセージ、またはメール（r23032167@gmail.com）にてサイト管理者までご連絡ください。",
        privacyCollectionTitle: "個人情報の取得について",
        privacyCollectionText: "当サイトでは、お問い合わせの際にDiscordのユーザー名やメールアドレスなどの情報をご提供いただく場合がありますが、これらの情報はお問い合わせへの対応以外の目的では使用しません。",
        privacyAnalyticsTitle: "アクセス解析ツールについて",
        privacyAnalyticsText: "当サイトでは、サイトの利用状況を把握するためにアクセス解析ツールを使用する場合があります。これらのツールはCookieを使用してデータを収集しますが、個人を特定する情報は含まれません。",
        privacyDisclaimerTitle: "免責事項",
        privacyDisclaimerText: "当サイトのコンテンツ・情報について、可能な限り正確な情報を掲載するよう努めていますが、正確性や安全性を保証するものではありません。",
        privacyCopyrightTitle: "著作権について",
        privacyCopyrightText: "当サイトで配布されているテクスチャの著作権は、制作者に帰属します。無断転載・無断使用を固く禁じます。",
        privacyChangesTitle: "プライバシーポリシーの変更について",
        privacyChangesText: "当サイトは、必要に応じて本ポリシーの内容を予告なく変更することがあります。",
        privacyContactTitle: "お問い合わせ",
        privacyContactText: "本ポリシーに関するお問い合わせは、Discordのダイレクトメッセージ、またはメール（r23032167@gmail.com）までご連絡ください。"
    },
    en: {
        siteTitle: "Rain Texture",
        metaDescription: "Minecraft texture and resource pack distribution site",
        homeLabel: "Rain Texture home",
        languageToggleAria: "Switch to Japanese",
        visitorStatsTitle: "Administrator-only site visits",
        refreshVisitorStats: "Refresh visit count",
        visits: "VISITS",
        previous: "PREVIOUS",
        next: "NEXT",
        postHeading: "Post a Texture",
        postNav: "POST",
        logout: "LOGOUT",
        postDescription: "Rain posts textures to share with everyone...",
        checkingAdmin: "Checking administrator...",
        textureNameLabel: "Texture Name",
        textureNamePlaceholder: "Example: Rain PvP Pack",
        descriptionLabel: "Description",
        descriptionPlaceholder: "Write a description of the texture.",
        versionLabel: "Version",
        versionPlaceholder: "Example: 1.0.0",
        previewImageLabel: "Preview Image",
        textureFileLabel: "Texture File",
        postSubmit: "Post",
        close: "Close",
        download: "Download",
        loginHeading: "Administrator Login",
        loginDescription: "Rain Texture administrator login",
        emailLabel: "EMAIL",
        emailPlaceholder: "Administrator email",
        passwordLabel: "PASSWORD",
        passwordPlaceholder: "Password",
        loginSubmit: "LOG IN",
        termsTitle: "Terms of Use",
        privacyTitle: "Privacy Policy",
        loading: "Loading",
        loadingTextures: "Loading textures...",
        loadFailed: "Could not load textures",
        databaseCheck: "Please check the Supabase database settings.",
        noTextures: "No textures are currently published",
        unexpectedError: "An error occurred",
        consoleCheck: "Please check the browser console.",
        downloadCount: "downloads",
        edit: "EDIT",
        delete: "DELETE",
        preparing: "Preparing...",
        downloadAgain: "Download again",
        downloadFailed: "Download failed.",
        adminOnlyPost: "Only administrators can post.",
        adminLoginRequired: "Please log in as an administrator.",
        postFormCheck: "Please check the post form settings.",
        nameRequired: "Please enter a texture name.",
        versionRequired: "Please enter a version.",
        imageRequired: "Please select a preview image.",
        fileRequired: "Please select a texture file.",
        postSuccess: "Texture posted successfully!",
        postFailed: "Failed to post texture.",
        loginFieldsRequired: "Please enter your email address and password.",
        loggingIn: "Logging in...",
        loginFailed: "Login failed. Please check your email address and password.",
        userFailed: "Could not retrieve user information.",
        notAdmin: "This account is not a Rain Texture administrator.",
        loginSuccess: "Logged in as administrator!",
        adminLoggedIn: "ADMINISTRATOR — LOGGED IN",
        adminArea: "Administrator area",
        statsLoading: "Loading...",
        statsFailed: "Unavailable (check SQL settings)",
        termsAboutTitle: "About This Site",
        termsAboutText: "Rain Texture is a site for sharing Minecraft textures and resource packs.",
        termsUseTitle: "Use",
        termsUseText: "Use each published texture according to its distribution conditions. Redistribution and modified versions are governed by the author's terms.",
        termsDisclaimerTitle: "Disclaimer",
        termsDisclaimerText: "The site operator is not responsible for issues caused by using distributed files. For Minecraft and other services, follow their respective terms.",
        termsProhibitedTitle: "Prohibited Activities",
        termsProhibitedText: "Unauthorized access to the site<br>Attacks against the site or servers<br>Harassment of others<br>Uploading illegal files<br>Any activity that interferes with site operations",
        termsChangesTitle: "Changes to These Terms",
        termsChangesText: "These Terms of Use may be changed when necessary.",
        termsContactTitle: "Contact",
        termsContactText: "For reports or removal requests, contact the administrator via Discord direct message or email (r23032167@gmail.com).",
        privacyCollectionTitle: "Collection of Personal Information",
        privacyCollectionText: "When you contact us, we may receive information such as your Discord username or email address. This information is used only to respond to inquiries.",
        privacyAnalyticsTitle: "Analytics Tools",
        privacyAnalyticsText: "We may use analytics tools to understand site usage. These tools use cookies but do not collect personally identifiable information.",
        privacyDisclaimerTitle: "Disclaimer",
        privacyDisclaimerText: "We strive to provide accurate content, but do not guarantee its accuracy or safety. The site operator is not liable for damages arising from site use.",
        privacyCopyrightTitle: "Copyright",
        privacyCopyrightText: "Copyright for textures distributed on this site belongs to their creators. Unauthorized redistribution or use is strictly prohibited.",
        privacyChangesTitle: "Changes to This Policy",
        privacyChangesText: "This policy may be changed without notice when necessary.",
        privacyContactTitle: "Contact",
        privacyContactText: "For questions about this policy, contact us via Discord direct message or email (r23032167@gmail.com)."
    }
};

let currentLanguage = localStorage.getItem("rain_texture_language") === "en" ? "en" : "ja";

function t(key) {
    return translations[currentLanguage][key] || translations.ja[key] || key;
}

function applyTranslations() {
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const attrNames = (element.dataset.i18nAttr || "").split("|").filter(Boolean);
        if (attrNames.length) {
            attrNames.forEach(attr => element.setAttribute(attr, t(key)));
        } else if (element.dataset.i18nRender === "html") {
            element.innerHTML = t(key);
        } else {
            element.textContent = t(key);
        }
    });

    document.querySelectorAll("[data-i18n-attr][data-i18n]").forEach(element => {
        const attrNames = (element.dataset.i18nAttr || "").split("|").filter(Boolean);
        const key = element.dataset.i18n;
        attrNames.forEach(attr => element.setAttribute(attr, t(key)));
    });

    const toggle = document.getElementById("languageToggle");
    if (toggle) {
        toggle.textContent = currentLanguage === "ja" ? "EN" : "日本語";
        toggle.setAttribute("aria-label", t("languageToggleAria"));
    }

    document.title = t("siteTitle");
}

function setLanguage(language) {
    currentLanguage = language === "en" ? "en" : "ja";
    localStorage.setItem("rain_texture_language", currentLanguage);
    applyTranslations();
    if (textures.length > 0) renderTextures();
    if (isAdmin) loadAdminVisitorStats();
}

let textures = [];

let currentPage = 1;

let selectedTexture = null;

let currentUser = null;

let isAdmin = false;
let downloadCounts = Object.create(null);
let visitorStatsLoaded = false;



const textureGrid =
    document.getElementById("textureGrid");

const previousPage =
    document.getElementById("previousPage");

const nextPage =
    document.getElementById("nextPage");

const pageNumber =
    document.getElementById("pageNumber");

const postForm =
    document.getElementById("postForm");

const postSection =
    document.getElementById("postSection");

const postButton =
    document.getElementById("postButton");

const exploreButton =
    document.getElementById("exploreButton");

const logoButton =
    document.getElementById("logoButton");

const languageToggle =
    document.getElementById("languageToggle");

const textureSection =
    document.getElementById("textureSection");


const loginButton =
    document.getElementById("loginButton");

const loginStatus =
    document.getElementById("loginStatus");

const loginModal =
    document.getElementById("loginModal");

const closeLoginModal =
    document.getElementById("closeLoginModal");

const loginForm =
    document.getElementById("loginForm");

const loginEmail =
    document.getElementById("loginEmail");

const loginPassword =
    document.getElementById("loginPassword");

const loginMessage =
    document.getElementById("loginMessage");

const logoutButton =
    document.getElementById("logoutButton");

const headerLogoutButton =
    document.getElementById("headerLogoutButton");


const textureModal =
    document.getElementById("textureModal");

const closeTextureModal =
    document.getElementById(
        "closeTextureModal"
    );

const detailImage =
    document.getElementById("detailImage");

const detailName =
    document.getElementById("detailName");

const detailDescription =
    document.getElementById(
        "detailDescription"
    );

const detailVersion =
    document.getElementById(
        "detailVersion"
    );

const detailDownload =
    document.getElementById(
        "detailDownload"
    );



const termsButton =
    document.getElementById("termsButton");

const termsModal =
    document.getElementById("termsModal");

const closeTermsModal =
    document.getElementById(
        "closeTermsModal"
    );



const privacyButton =
    document.getElementById("privacyButton");

const privacyModal =
    document.getElementById("privacyModal");

const closePrivacyModal =
    document.getElementById(
        "closePrivacyModal"
    );



function elementExists(element) {

    return element !== null;

}

function syncModalScrollLock() {
    const modalIsOpen = Boolean(
        document.querySelector(".modal-overlay.active")
    );

    document.documentElement.classList.toggle("modal-open", modalIsOpen);
    document.body.classList.toggle("modal-open", modalIsOpen);
}

document.addEventListener("wheel", function (event) {
    if (!document.documentElement.classList.contains("modal-open")) return;

    const target = event.target;
    if (!(target instanceof Element) || !target.closest(".modal-card")) {
        event.preventDefault();
    }
}, { passive: false });



function escapeHTML(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}



function safeImageURL(url) {
    if (!url) {
        return "";
    }
    try {
        const u = new URL(url, location.href);
        return (u.protocol === "https:") ? u.href : "";
    } catch {
        return "";
    }
}



// A random browser token is used instead of personal information. Repeated visits
// from this browser token are counted at most once per rolling 24-hour period.
function getVisitorToken() {
    const key = "rain_texture_visitor_id";
    try {
        let token = localStorage.getItem(key);
        if (!token || !/^[0-9a-f-]{36}$/i.test(token)) {
            token = (crypto.randomUUID ? crypto.randomUUID() :
                "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
                    const r = Math.random() * 16 | 0;
                    return (c === "x" ? r : (r & 0x3 | 0x8)).toString(16);
                }));
            localStorage.setItem(key, token);
        }
        return token;
    } catch (e) {
        // Storage disabled: use a per-page token; this may count each page load.
        return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    }
}

async function recordUniqueVisit() {
    try {
        const { error } = await supabaseClient.rpc("record_unique_site_visit", {
            p_visitor_id: getVisitorToken()
        });
        if (error) console.error("Visit recording failed:", error);
    } catch (error) {
        console.error("Visit recording failed:", error);
    }
}

async function loadPublicDownloadCounts() {
    try {
        const { data, error } = await supabaseClient
            .from("texture_download_counts")
            .select("texture_id, download_count");
        if (error) throw error;
        downloadCounts = Object.create(null);
        (data || []).forEach(row => {
            downloadCounts[String(row.texture_id)] = Number(row.download_count || 0);
        });
    } catch (error) {
        // The site remains usable before the SQL migration is applied.
        console.error("Could not load download counts. Apply supabase/analytics.sql:", error);
    }
}

async function loadAdminVisitorStats() {
    if (!isAdmin) return;
    const output = document.getElementById("visitorStatsValue");
    if (!output) return;
    output.textContent = t("statsLoading");
    try {
        const { data, error } = await supabaseClient.rpc("get_admin_unique_visit_count");
        if (error) throw error;
        // The RPC itself checks auth.uid(); UI hiding is not the security boundary.
        output.textContent = currentLanguage === "ja"
            ? Number(data || 0).toLocaleString("ja-JP") + " 回"
            : Number(data || 0).toLocaleString("en-US") + " visits";
        visitorStatsLoaded = true;
    } catch (error) {
        console.error("Admin visitor stats failed:", error);
        output.textContent = t("statsFailed");
    }
}

async function initializeApp() {

    console.log(
        "Rain Texture starting..."
    );


    if (
        !SUPABASE_PUBLISHABLE_KEY ||
        SUPABASE_PUBLISHABLE_KEY ===
        "ここにあなたのsb_publishableキー"
    ) {

        console.error(
            "Supabase Publishable Keyが設定されていません。"
        );

        if (
            elementExists(loginStatus)
        ) {

            loginStatus.textContent =
                "Supabaseキーが設定されていません。";

        }

        return;

    }


    await checkCurrentUser();

    await loadTextures();


    supabaseClient.auth.onAuthStateChange(
        function (
            event,
            session
        ) {

            console.log(
                "Auth event:",
                event
            );


            currentUser =
                session?.user ?? null;


            updateAdminState();




            setTimeout(
                function () {

                    loadTextures();

                },
                0
            );

        }
    );

}


async function checkCurrentUser() {

    try {

        const {
            data,
            error
        } =
            await supabaseClient.auth.getUser();


        if (error) {

            currentUser =
                null;

        } else {

            currentUser =
                data?.user ?? null;

        }


        updateAdminState();

    } catch (error) {

        console.error(
            "ユーザー確認エラー:",
            error
        );

        currentUser =
            null;

        updateAdminState();

    }

}


function updateVisitorStatsVisibility() {
    const visitorStatsPanel = document.getElementById("visitorStatsPanel");
    if (!visitorStatsPanel) return;
    // Show the compact admin-only counter only at the very top of the page.
    visitorStatsPanel.style.display = isAdmin && window.scrollY <= 4 ? "inline-flex" : "none";
}

window.addEventListener("scroll", updateVisitorStatsVisibility, { passive: true });

function updateAdminState() {

    isAdmin =
        !!currentUser &&
        currentUser.id ===
        ADMIN_USER_ID;


    updateVisitorStatsVisibility();
    if (isAdmin) loadAdminVisitorStats();

    if (
        elementExists(postSection)
    ) {

        postSection.style.display =
            isAdmin
                ? ""
                : "none";

    }


    if (
        elementExists(postButton)
    ) {

        postButton.style.display =
            isAdmin
                ? ""
                : "none";

    }

    if (
        elementExists(postForm)
    ) {

        postForm.style.display =
            isAdmin
                ? "block"
                : "none";

    }

    if (
        elementExists(loginStatus)
    ) {

        loginStatus.textContent =
            isAdmin
                ? t("adminLoggedIn")
                : t("adminArea");

    }



    if (
        elementExists(loginButton)
    ) {

        loginButton.style.display =
            isAdmin
                ? "none"
                : "";

    }



    if (
        elementExists(headerLogoutButton)
    ) {

        headerLogoutButton.style.display =
            isAdmin
                ? ""
                : "none";

    }



    if (
        elementExists(logoutButton)
    ) {

        logoutButton.style.display =
            isAdmin
                ? "block"
                : "none";

    }


    if (
        textures.length > 0
    ) {

        renderTextures();

    }

}

async function loadTextures() {

    if (
        !elementExists(textureGrid)
    ) {

        return;

    }


    textureGrid.innerHTML = `

        <div class="no-results">

            <strong>
                ${t("loading")}
            </strong>

            <span>
                ${t("loadingTextures")}
            </span>

        </div>

    `;


    try {

        const {
            data,
            error
        } =
            await supabaseClient
                .from("textures")
                .select("*")
                .order(
                    "created_at",
                    {
                        ascending: false
                    }
                );


        if (error) {

            console.error(
                "Texture loading error:",
                error
            );


            textureGrid.innerHTML = `

                <div class="no-results">

                    <strong>
                        ${t("loadFailed")}
                    </strong>

                    <span>
                        ${t("databaseCheck")}
                    </span>

                </div>

            `;

            return;

        }


        textures =
            Array.isArray(data)
                ? data
                : [];

        await loadPublicDownloadCounts();
        await recordUniqueVisit();


        const totalPages =
            Math.max(
                1,
                Math.ceil(
                    textures.length /
                    ITEMS_PER_PAGE
                )
            );


        if (
            currentPage > totalPages
        ) {

            currentPage =
                totalPages;

        }


        renderTextures();

    } catch (error) {

        console.error(
            "Unexpected loading error:",
            error
        );


        textureGrid.innerHTML = `

            <div class="no-results">

                <strong>
                    ${t("unexpectedError")}
                </strong>

                <span>
                    ${t("consoleCheck")}
                </span>

            </div>

        `;

    }

}


function renderTextures() {

    if (
        !elementExists(textureGrid)
    ) {

        return;

    }


    textureGrid.innerHTML = "";


    if (
        textures.length === 0
    ) {

        textureGrid.innerHTML = `

            <div class="no-results">

                <strong>
                    ${t("noTextures")}
                </strong>

            </div>

        `;


        updatePagination();

        return;

    }


    const start =
        (currentPage - 1) *
        ITEMS_PER_PAGE;


    const end =
        start +
        ITEMS_PER_PAGE;


    const pageTextures =
        textures.slice(
            start,
            end
        );


    pageTextures.forEach(
        function (
            texture,
            index
        ) {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "texture-card";


            card.style.animationDelay =
                `${index * 0.04}s`;


            const imageURL =
                safeImageURL(texture.image_url);




            const adminButtons =
                isAdmin
                    ? `

                        <div
                            class="admin-texture-actions"
                            style="
                                display:flex;
                                gap:8px;
                                margin-top:10px;
                            "
                        >

                            <button
                                type="button"
                                class="texture-edit-button"
                                data-texture-id="${escapeHTML(texture.id)}"
                            >
                                ${t("edit")}
                            </button>

                            <button
                                type="button"
                                class="texture-delete-button"
                                data-texture-id="${escapeHTML(texture.id)}"
                            >
                                ${t("delete")}
                            </button>

                        </div>

                    `
                    : "";


            card.innerHTML = `

                <img
                    class="texture-image"
                    src="${escapeHTML(imageURL)}"
                    alt="${escapeHTML(texture.name)}"
                    loading="lazy"
                >


                <div class="texture-info">

                    <h3 class="texture-name">
                        ${escapeHTML(texture.name)}
                    </h3>


                    <p class="texture-description">
                        ${escapeHTML(texture.description)}
                    </p>


                    <span class="texture-version">
                        Ver. ${escapeHTML(texture.version)}
                    </span>
                    <span class="texture-download-count" aria-label="${t("download")}">
                        ${Number(downloadCounts[String(texture.id)] || 0).toLocaleString(currentLanguage === "ja" ? "ja-JP" : "en-US")} ${t("downloadCount")}
                    </span>


                    <button
                        class="download-button"
                        type="button"
                    >
                        ${t("download")}
                    </button>


                    ${adminButtons}

                </div>

            `;



            card.addEventListener(
                "click",
                function (event) {

                    if (
                        event.target.closest(
                            ".download-button"
                        )
                    ) {

                        return;

                    }


                    if (
                        event.target.closest(
                            ".texture-edit-button"
                        )
                    ) {

                        return;

                    }


                    if (
                        event.target.closest(
                            ".texture-delete-button"
                        )
                    ) {

                        return;

                    }


                    openTextureDetails(
                        texture
                    );

                }
            );



            const downloadButton =
                card.querySelector(
                    ".download-button"
                );


            if (
                downloadButton
            ) {

                downloadButton.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();


                        openTextureDetails(
                            texture
                        );

                    }
                );

            }



            const editButton =
                card.querySelector(
                    ".texture-edit-button"
                );


            if (
                editButton
            ) {

                editButton.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();


                        if (!isAdmin) {

                            return;

                        }


                        openEditModal(
                            texture
                        );

                    }
                );

            }



            const deleteButton =
                card.querySelector(
                    ".texture-delete-button"
                );


            if (
                deleteButton
            ) {

                deleteButton.addEventListener(
                    "click",
                    async function (event) {

                        event.stopPropagation();


                        if (!isAdmin) {

                            return;

                        }


                        await deleteTexture(
                            texture
                        );

                    }
                );

            }


            textureGrid.appendChild(
                card
            );

        }
    );


    updatePagination();

}



function openTextureDetails(
    texture
) {

    selectedTexture =
        texture;


    if (
        elementExists(detailImage)
    ) {

        detailImage.src =
            safeImageURL(texture.image_url);

        detailImage.alt =
            texture.name || "";

    }


    if (
        elementExists(detailName)
    ) {

        detailName.textContent =
            texture.name || "";

    }


    if (
        elementExists(detailDescription)
    ) {

        detailDescription.textContent =
            texture.description || "";

    }


    if (
        elementExists(detailVersion)
    ) {

        detailVersion.textContent =
            `VERSION ${texture.version || ""}`;

    }


    if (
        elementExists(textureModal)
    ) {

        textureModal.classList.add(
            "active"
        );


        syncModalScrollLock();

    }

}



function closeTextureDetails() {

    if (
        elementExists(textureModal)
    ) {

        textureModal.classList.remove(
            "active"
        );

    }


    syncModalScrollLock();

}




if (
    elementExists(closeTextureModal)
) {

    closeTextureModal.addEventListener(
        "click",
        closeTextureDetails
    );

}



if (
    elementExists(textureModal)
) {

    textureModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                textureModal
            ) {

                closeTextureDetails();

            }

        }
    );

}




function openTermsModal() {

    if (
        elementExists(termsModal)
    ) {

        termsModal.classList.add(
            "active"
        );


        syncModalScrollLock();

    }

}



function closeTermsModalFunction() {

    if (
        elementExists(termsModal)
    ) {

        termsModal.classList.remove(
            "active"
        );

    }


    syncModalScrollLock();

}



if (
    elementExists(termsButton)
) {

    termsButton.addEventListener(
        "click",
        openTermsModal
    );

}



if (
    elementExists(closeTermsModal)
) {

    closeTermsModal.addEventListener(
        "click",
        closeTermsModalFunction
    );

}



if (
    elementExists(termsModal)
) {

    termsModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                termsModal
            ) {

                closeTermsModalFunction();

            }

        }
    );

}




function openPrivacyModal() {

    if (
        elementExists(privacyModal)
    ) {

        privacyModal.classList.add(
            "active"
        );


        syncModalScrollLock();

    }

}



function closePrivacyModalFunction() {

    if (
        elementExists(privacyModal)
    ) {

        privacyModal.classList.remove(
            "active"
        );

    }


    syncModalScrollLock();

}



if (
    elementExists(privacyButton)
) {

    privacyButton.addEventListener(
        "click",
        openPrivacyModal
    );

}



if (
    elementExists(closePrivacyModal)
) {

    closePrivacyModal.addEventListener(
        "click",
        closePrivacyModalFunction
    );

}



if (
    elementExists(privacyModal)
) {

    privacyModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                privacyModal
            ) {

                closePrivacyModalFunction();

            }

        }
    );

}




if (
    elementExists(detailDownload)
) {

    detailDownload.addEventListener(
        "click",
        function () {

            if (
                !selectedTexture
            ) {

                return;

            }


            performDownload(
                selectedTexture,
                detailDownload
            );

        }
    );

}



function updatePagination() {

    if (
        !elementExists(pageNumber) ||
        !elementExists(previousPage) ||
        !elementExists(nextPage)
    ) {

        return;

    }


    const totalPages =
        Math.max(
            1,
            Math.ceil(
                textures.length /
                ITEMS_PER_PAGE
            )
        );


    pageNumber.textContent =
        `${currentPage} / ${totalPages}`;


    previousPage.disabled =
        currentPage <= 1;


    nextPage.disabled =
        currentPage >= totalPages;

}



if (
    elementExists(previousPage)
) {

    previousPage.addEventListener(
        "click",
        function () {

            if (
                currentPage > 1
            ) {

                currentPage--;

                renderTextures();

                scrollToTextures();

            }

        }
    );

}


if (
    elementExists(nextPage)
) {

    nextPage.addEventListener(
        "click",
        function () {

            const totalPages =
                Math.max(
                    1,
                    Math.ceil(
                        textures.length /
                        ITEMS_PER_PAGE
                    )
                );


            if (
                currentPage <
                totalPages
            ) {

                currentPage++;

                renderTextures();

                scrollToTextures();

            }

        }
    );

}



if (
    elementExists(loginButton)
) {

    loginButton.addEventListener(
        "click",
        function () {

            if (isAdmin) {

                return;

            }


            openLoginModal();

        }
    );

}




if (
    elementExists(headerLogoutButton)
) {

    headerLogoutButton.addEventListener(
        "click",
        async function () {

            await logoutAdmin();

        }
    );

}



if (
    elementExists(postButton)
) {

    postButton.addEventListener(
        "click",
        function () {

            if (isAdmin) {

                if (
                    elementExists(postSection)
                ) {

                    postSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }

                return;

            }


            openLoginModal();

        }
    );

}


if (
    elementExists(logoButton)
) {

    logoButton.addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}



if (
    elementExists(exploreButton)
) {

    exploreButton.addEventListener(
        "click",
        function () {

            if (
                elementExists(textureSection)
            ) {

                textureSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

}



function openLoginModal() {

    if (
        !elementExists(loginModal)
    ) {

        return;

    }


    if (
        elementExists(loginMessage)
    ) {

        loginMessage.textContent =
            "";

    }


    loginModal.classList.add(
        "active"
    );


    syncModalScrollLock();


    if (
        elementExists(loginEmail)
    ) {

        loginEmail.focus();

    }

}



function closeLoginModalFunction() {

    if (
        elementExists(loginModal)
    ) {

        loginModal.classList.remove(
            "active"
        );

    }


    syncModalScrollLock();

}


if (
    elementExists(closeLoginModal)
) {

    closeLoginModal.addEventListener(
        "click",
        closeLoginModalFunction
    );

}



if (
    elementExists(loginModal)
) {

    loginModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                loginModal
            ) {

                closeLoginModalFunction();

            }

        }
    );

}



if (
    elementExists(loginForm)
) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const email =
                loginEmail.value.trim();


            const password =
                loginPassword.value;


            if (
                !email ||
                !password
            ) {

                if (
                    elementExists(loginMessage)
                ) {

                    loginMessage.textContent =
                        t("loginFieldsRequired");

                }

                return;

            }


            if (
                elementExists(loginMessage)
            ) {

                loginMessage.textContent =
                    t("loggingIn");

            }


            try {

                const {
                    data,
                    error
                } =
                    await supabaseClient.auth
                        .signInWithPassword({
                            email:
                                email,

                            password:
                                password
                        });


                if (error) {

                    console.error(
                        "Login error:",
                        error
                    );


                    if (
                        elementExists(
                            loginMessage
                        )
                    ) {

                        loginMessage.textContent =
                            t("loginFailed");

                    }

                    return;

                }


                const user =
                    data?.user;


                if (
                    !user
                ) {

                    if (
                        elementExists(
                            loginMessage
                        )
                    ) {

                        loginMessage.textContent =
                            t("userFailed");

                    }

                    return;

                }



                if (
                    user.id !==
                    ADMIN_USER_ID
                ) {

                    await supabaseClient.auth.signOut();


                    if (
                        elementExists(
                            loginMessage
                        )
                    ) {

                        loginMessage.textContent =
                            t("notAdmin");

                    }

                    return;

                }


                currentUser =
                    user;


                updateAdminState();


                if (
                    elementExists(
                        loginMessage
                    )
                ) {

                    loginMessage.textContent =
                        t("loginSuccess");

                }


                setTimeout(
                    function () {

                        closeLoginModalFunction();

                    },
                    700
                );

            } catch (error) {

                console.error(
                    "Unexpected login error:",
                    error
                );


                if (
                    elementExists(
                        loginMessage
                    )
                ) {

                    loginMessage.textContent =
                        "ログイン中にエラーが発生しました。";

                }

            }

        }
    );

}



async function logoutAdmin() {

    try {

        const {
            error
        } =
            await supabaseClient.auth.signOut();


        if (error) {

            throw error;

        }


        currentUser =
            null;


        isAdmin =
            false;


        updateAdminState();


        alert(
            "ログアウトしました。"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


    } catch (error) {

        console.error(
            "Logout error:",
            error
        );


        alert(
            "ログアウトに失敗しました。"
        );

    }

}


if (
    elementExists(logoutButton)
) {

    logoutButton.addEventListener(
        "click",
        async function () {

            await logoutAdmin();

        }
    );

}



if (
    elementExists(postForm)
) {

    postForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            if (!isAdmin) {

                alert(
                    t("adminOnlyPost")
                );

                return;

            }


            const {
                data:
                userData,
                error:
                userError
            } =
                await supabaseClient.auth.getUser();


            const user =
                userData?.user;


            if (
                userError ||
                !user ||
                user.id !== ADMIN_USER_ID
            ) {

                alert(
                    t("adminLoginRequired")
                );

                return;

            }


            const nameInput =
                document.getElementById(
                    "textureName"
                );


            const descriptionInput =
                document.getElementById(
                    "textureDescription"
                );


            const versionInput =
                document.getElementById(
                    "textureVersion"
                );


            const imageInput =
                document.getElementById(
                    "textureImage"
                );


            const fileInput =
                document.getElementById(
                    "textureFile"
                );


            if (
                !nameInput ||
                !descriptionInput ||
                !versionInput ||
                !imageInput ||
                !fileInput
            ) {

                alert(
                    t("postFormCheck")
                );

                return;

            }


            const name =
                nameInput.value.trim();


            const description =
                descriptionInput.value.trim();


            const version =
                versionInput.value.trim();


            if (!name) {

                alert(
                    t("nameRequired")
                );

                nameInput.focus();

                return;

            }


            if (!version) {

                alert(
                    t("versionRequired")
                );

                versionInput.focus();

                return;

            }


            if (
                imageInput.files.length === 0
            ) {

                alert(
                    t("imageRequired")
                );

                return;

            }


            if (
                fileInput.files.length === 0
            ) {

                alert(
                    t("fileRequired")
                );

                return;

            }


            const imageFile =
                imageInput.files[0];


            const textureFile =
                fileInput.files[0];


            const safeName =
                sanitizeFileName(
                    name
                );


            const uniqueID =
                `${Date.now()}-${Math.random()
                    .toString(36)
                    .substring(2, 9)}`;


            const imageExtension =
                getFileExtension(
                    imageFile.name
                );


            const textureExtension =
                getFileExtension(
                    textureFile.name
                );


            const imagePath =
                `${safeName}-${uniqueID}.${imageExtension}`;


            const filePath =
                `${safeName}-${uniqueID}.${textureExtension}`;


            const submitButton =
                postForm.querySelector(
                    ".submit-button"
                );


            if (submitButton) {

                submitButton.disabled =
                    true;

                submitButton.textContent =
                    "アップロード中...";

            }


            let imageUploaded =
                false;

            let fileUploaded =
                false;


            try {


                const {
                    error:
                    imageError
                } =
                    await supabaseClient.storage
                        .from(IMAGE_BUCKET)
                        .upload(
                            imagePath,
                            imageFile,
                            {
                                cacheControl:
                                    "3600",

                                upsert:
                                    false,

                                contentType:
                                    imageFile.type
                            }
                        );


                if (imageError) {

                    throw new Error(
                        "画像のアップロードに失敗しました: " +
                        imageError.message
                    );

                }


                imageUploaded =
                    true;




                const {
                    error:
                    fileError
                } =
                    await supabaseClient.storage
                        .from(FILE_BUCKET)
                        .upload(
                            filePath,
                            textureFile,
                            {
                                cacheControl:
                                    "3600",

                                upsert:
                                    false,

                                contentType:
                                    textureFile.type ||
                                    "application/octet-stream"
                            }
                        );


                if (fileError) {

                    throw new Error(
                        "テクスチャファイルのアップロードに失敗しました: " +
                        fileError.message
                    );

                }


                fileUploaded =
                    true;



                const {
                    data:
                    imagePublicData
                } =
                    supabaseClient.storage
                        .from(IMAGE_BUCKET)
                        .getPublicUrl(
                            imagePath
                        );


                const imageURL =
                    imagePublicData?.publicUrl ||
                    "";


                if (!imageURL) {

                    throw new Error(
                        "画像URLを取得できませんでした。"
                    );

                }


                const {
                    data:
                    insertedData,
                    error:
                    databaseError
                } =
                    await supabaseClient
                        .from("textures")
                        .insert([
                            {
                                name:
                                    name,

                                description:
                                    description,

                                version:
                                    version,

                                image_url:
                                    imageURL,

                                file_url:
                                    filePath
                            }
                        ])
                        .select()
                        .single();


                if (databaseError) {

                    throw new Error(
                        "Databaseへの保存に失敗しました: " +
                        databaseError.message
                    );

                }


                postForm.reset();


                await loadTextures();


                if (
                    elementExists(
                        textureSection
                    )
                ) {

                    textureSection.scrollIntoView({
                        behavior:
                            "smooth"
                    });

                }


                alert(
                    t("postSuccess")
                );

            } catch (error) {

                console.error(
                    "投稿エラー:",
                    error
                );


                if (imageUploaded) {

                    await supabaseClient.storage
                        .from(IMAGE_BUCKET)
                        .remove([
                            imagePath
                        ]);

                }


                if (fileUploaded) {

                    await supabaseClient.storage
                        .from(FILE_BUCKET)
                        .remove([
                            filePath
                        ]);

                }


                alert(
                    error.message ||
                    t("postFailed")
                );

            } finally {

                if (submitButton) {

                    submitButton.disabled =
                        false;

                    submitButton.textContent =
                        "投稿する";

                }

            }

        }
    );

}



function sanitizeFileName(
    fileName
) {

    return String(fileName)
        .trim()
        .replace(
            /[\\/:*?"<>|]/g,
            "_"
        )
        .replace(
            /\s+/g,
            "_"
        )
        .substring(
            0,
            80
        );

}



function getFileExtension(
    fileName
) {

    const parts =
        String(fileName)
            .split(".");


    if (
        parts.length < 2
    ) {

        return "bin";

    }


    return parts
        .pop()
        .toLowerCase()
        .replace(
            /[^a-z0-9]/g,
            ""
        ) || "bin";

}



async function getPrivateDownloadURL(
    texture
) {

    if (
        !texture
    ) {

        throw new Error(
            "テクスチャが選択されていません。"
        );

    }


    let filePath =
        texture.file_url || "";


    if (!filePath) {

        throw new Error(
            "ダウンロードファイルが登録されていません。"
        );

    }



    if (
        filePath.startsWith("http://") ||
        filePath.startsWith("https://")
    ) {

        try {

            const parsedURL =
                new URL(filePath);


            const marker =
                `/storage/v1/object/public/${FILE_BUCKET}/`;


            const markerIndex =
                parsedURL.pathname.indexOf(
                    marker
                );


            if (
                markerIndex !== -1
            ) {

                filePath =
                    decodeURIComponent(
                        parsedURL.pathname.substring(
                            markerIndex +
                            marker.length
                        )
                    );

            }

        } catch {



        }

    }


    console.log(
        "Creating signed URL for:",
        filePath
    );


    const {
        data,
        error
    } =
        await supabaseClient.storage
            .from(FILE_BUCKET)
            .createSignedUrl(
                filePath,
                SIGNED_URL_EXPIRES,
                {
                    download:
                        getDownloadFileName(
                            texture
                        )
                }
            );


    if (error) {

        console.error(
            "Signed URL error:",
            error
        );


        throw new Error(
            "ダウンロードURLを作成できませんでした: " +
            error.message
        );

    }


    const signedURL =
        data?.signedUrl;


    if (!signedURL) {

        throw new Error(
            "ダウンロードURLを取得できませんでした。"
        );

    }


    return signedURL;

}


async function performDownload(
    texture,
    button
) {

    if (
        !texture
    ) {

        return;

    }


    const originalButtonText =
        button
            ? button.textContent
            : "";


    if (
        button
    ) {

        button.disabled =
            true;


        button.textContent =
            t("preparing");

    }


    try {

        const signedURL =
            await getPrivateDownloadURL(
                texture
            );


        // URLの発行に成功した時点でダウンロード開始として記録します。
        // カウントはDB側RPCで加算し、公開読み取り可能な集計テーブルに反映します。
        const { error: countError } = await supabaseClient.rpc("record_texture_download", {
            p_texture_id: String(texture.id)
        });
        if (countError) console.error("Download count update failed:", countError);
        else {
            downloadCounts[String(texture.id)] = Number(downloadCounts[String(texture.id)] || 0) + 1;
            renderTextures();
        }

        window.location.assign(signedURL);


        if (
            button
        ) {

            button.textContent =
                t("downloadAgain");

        }

    } catch (error) {

        console.error(
            "Download error:",
            error
        );


        alert(
            error.message ||
            t("downloadFailed")
        );


        if (
            button
        ) {

            button.textContent =
                originalButtonText;

        }

    } finally {

        if (
            button
        ) {

            button.disabled =
                false;

        }

    }

}



function getDownloadFileName(
    texture
) {

    const name =
        sanitizeFileName(
            texture.name ||
            "texture"
        );


    const path =
        String(
            texture.file_url ||
            ""
        );


    try {

        let pathname =
            path;


        if (
            path.startsWith("http://") ||
            path.startsWith("https://")
        ) {

            pathname =
                new URL(
                    path
                ).pathname;

        }


        const lastPart =
            decodeURIComponent(
                pathname
                    .split("/")
                    .pop()
            );


        const extension =
            getFileExtension(
                lastPart
            );


        return `${name}.${extension}`;

    } catch {

        return `${name}.zip`;

    }

}


function createEditModal() {

    if (
        document.getElementById(
            "editTextureModal"
        )
    ) {

        return document.getElementById(
            "editTextureModal"
        );

    }


    const modal =
        document.createElement("div");


    modal.id =
        "editTextureModal";


    modal.className =
        "modal-overlay";


    modal.innerHTML = `

        <div class="modal-card">

            <button
                class="modal-close"
                id="closeEditTextureModal"
                type="button"
                aria-label="閉じる"
            >
                ×
            </button>


            <h2>
                EDIT TEXTURE
            </h2>


            <form id="editTextureForm">


                <div class="form-group">

                    <label for="editTextureName">
                        テクスチャ名
                    </label>

                    <input
                        id="editTextureName"
                        type="text"
                        required
                    >

                </div>


                <div class="form-group">

                    <label for="editTextureDescription">
                        説明
                    </label>

                    <textarea
                        id="editTextureDescription"
                    ></textarea>

                </div>


                <div class="form-group">

                    <label for="editTextureVersion">
                        バージョン
                    </label>

                    <input
                        id="editTextureVersion"
                        type="text"
                        required
                    >

                </div>


                <div class="form-group">

                    <label for="editTextureImage">
                        新しいプレビュー画像
                    </label>

                    <input
                        id="editTextureImage"
                        type="file"
                        accept="image/*"
                    >

                </div>


                <div class="form-group">

                    <label for="editTextureFile">
                        新しいテクスチャファイル
                    </label>

                    <input
                        id="editTextureFile"
                        type="file"
                        accept=".mcpack,.zip,.mcaddon"
                    >

                </div>


                <button
                    class="submit-button"
                    id="editTextureSubmit"
                    type="submit"
                >
                    SAVE CHANGES
                </button>


                <p
                    id="editTextureMessage"
                    class="modal-text"
                ></p>


            </form>

        </div>

    `;


    document.body.appendChild(
        modal
    );


    const closeButton =
        document.getElementById(
            "closeEditTextureModal"
        );


    closeButton.addEventListener(
        "click",
        closeEditModal
    );


    modal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                modal
            ) {

                closeEditModal();

            }

        }
    );


    const form =
        document.getElementById(
            "editTextureForm"
        );


    form.addEventListener(
        "submit",
        submitEditTexture
    );


    return modal;

}


function openEditModal(
    texture
) {

    if (!isAdmin) {

        alert(
            "管理者のみ編集できます。"
        );

        return;

    }


    selectedTexture =
        texture;


    const modal =
        createEditModal();


    document.getElementById(
        "editTextureName"
    ).value =
        texture.name || "";


    document.getElementById(
        "editTextureDescription"
    ).value =
        texture.description || "";


    document.getElementById(
        "editTextureVersion"
    ).value =
        texture.version || "";


    document.getElementById(
        "editTextureImage"
    ).value =
        "";


    document.getElementById(
        "editTextureFile"
    ).value =
        "";


    document.getElementById(
        "editTextureMessage"
    ).textContent =
        "";


    modal.classList.add(
        "active"
    );


    syncModalScrollLock();

}


function closeEditModal() {

    const modal =
        document.getElementById(
            "editTextureModal"
        );


    if (
        modal
    ) {

        modal.classList.remove(
            "active"
        );

    }


    syncModalScrollLock();

}


async function submitEditTexture(
    event
) {

    event.preventDefault();


    if (!isAdmin) {

        alert(
            "管理者のみ編集できます。"
        );

        return;

    }


    if (
        !selectedTexture
    ) {

        alert(
            "編集するテクスチャが選択されていません。"
        );

        return;

    }


    const name =
        document.getElementById(
            "editTextureName"
        ).value.trim();


    const description =
        document.getElementById(
            "editTextureDescription"
        ).value.trim();


    const version =
        document.getElementById(
            "editTextureVersion"
        ).value.trim();


    const imageInput =
        document.getElementById(
            "editTextureImage"
        );


    const fileInput =
        document.getElementById(
            "editTextureFile"
        );


    const submitButton =
        document.getElementById(
            "editTextureSubmit"
        );


    const message =
        document.getElementById(
            "editTextureMessage"
        );


    if (!name) {

        message.textContent =
            "テクスチャ名を入力してください。";

        return;

    }


    if (!version) {

        message.textContent =
            "バージョンを入力してください。";

        return;

    }


    submitButton.disabled =
        true;


    submitButton.textContent =
        "保存中...";


    message.textContent =
        "保存しています...";


    const oldImageURL =
        selectedTexture.image_url || "";


    const oldFilePath =
        selectedTexture.file_url || "";


    let newImagePath =
        null;


    let newFilePath =
        null;


    try {

        const {
            data:
            userData,
            error:
            userError
        } =
            await supabaseClient.auth.getUser();


        const user =
            userData?.user;


        if (
            userError ||
            !user ||
            user.id !== ADMIN_USER_ID
        ) {

            throw new Error(
                "管理者としてログインしてください。"
            );

        }



        if (
            imageInput.files.length > 0
        ) {

            const imageFile =
                imageInput.files[0];


            const safeName =
                sanitizeFileName(
                    name
                );


            const uniqueID =
                `${Date.now()}-${Math.random()
                    .toString(36)
                    .substring(2, 9)}`;


            const extension =
                getFileExtension(
                    imageFile.name
                );


            newImagePath =
                `${safeName}-${uniqueID}.${extension}`;


            const {
                error:
                imageError
            } =
                await supabaseClient.storage
                    .from(IMAGE_BUCKET)
                    .upload(
                        newImagePath,
                        imageFile,
                        {
                            cacheControl:
                                "3600",

                            upsert:
                                false,

                            contentType:
                                imageFile.type
                        }
                    );


            if (imageError) {

                throw new Error(
                    "新しい画像のアップロードに失敗しました: " +
                    imageError.message
                );

            }

        }




        if (
            fileInput.files.length > 0
        ) {

            const textureFile =
                fileInput.files[0];


            const safeName =
                sanitizeFileName(
                    name
                );


            const uniqueID =
                `${Date.now()}-${Math.random()
                    .toString(36)
                    .substring(2, 9)}`;


            const extension =
                getFileExtension(
                    textureFile.name
                );


            newFilePath =
                `${safeName}-${uniqueID}.${extension}`;


            const {
                error:
                fileError
            } =
                await supabaseClient.storage
                    .from(FILE_BUCKET)
                    .upload(
                        newFilePath,
                        textureFile,
                        {
                            cacheControl:
                                "3600",

                            upsert:
                                false,

                            contentType:
                                textureFile.type ||
                                "application/octet-stream"
                        }
                    );


            if (fileError) {

                throw new Error(
                    "新しいテクスチャファイルのアップロードに失敗しました: " +
                    fileError.message
                );

            }

        }




        let newImageURL =
            oldImageURL;


        if (
            newImagePath
        ) {

            const {
                data:
                publicData
            } =
                supabaseClient.storage
                    .from(IMAGE_BUCKET)
                    .getPublicUrl(
                        newImagePath
                    );


            newImageURL =
                publicData?.publicUrl ||
                "";


            if (!newImageURL) {

                throw new Error(
                    "新しい画像URLを取得できませんでした。"
                );

            }

        }




        const newDatabaseFilePath =
            newFilePath ||
            oldFilePath;


        const {
            data:
            updatedData,
            error:
            updateError
        } =
            await supabaseClient
                .from("textures")
                .update({
                    name:
                        name,

                    description:
                        description,

                    version:
                        version,

                    image_url:
                        newImageURL,

                    file_url:
                        newDatabaseFilePath
                })
                .eq(
                    "id",
                    selectedTexture.id
                )
                .select()
                .single();


        if (updateError) {

            throw new Error(
                "Databaseの更新に失敗しました: " +
                updateError.message
            );

        }



        if (
            newImagePath &&
            oldImageURL
        ) {

            const oldImagePath =
                getStoragePathFromURL(
                    oldImageURL,
                    IMAGE_BUCKET
                );


            if (
                oldImagePath
            ) {

                await supabaseClient.storage
                    .from(IMAGE_BUCKET)
                    .remove([
                        oldImagePath
                    ]);

            }

        }




        if (
            newFilePath &&
            oldFilePath
        ) {

            const oldFileStoragePath =
                getStoragePathFromValue(
                    oldFilePath,
                    FILE_BUCKET
                );


            if (
                oldFileStoragePath
            ) {

                await supabaseClient.storage
                    .from(FILE_BUCKET)
                    .remove([
                        oldFileStoragePath
                    ]);

            }

        }


        console.log(
            "編集成功:",
            updatedData
        );


        closeEditModal();


        selectedTexture =
            null;


        await loadTextures();


        alert(
            "テクスチャを更新しました！"
        );


    } catch (error) {

        console.error(
            "Edit error:",
            error
        );


        if (
            newImagePath
        ) {

            await supabaseClient.storage
                .from(IMAGE_BUCKET)
                .remove([
                    newImagePath
                ]);

        }


        if (
            newFilePath
        ) {

            await supabaseClient.storage
                .from(FILE_BUCKET)
                .remove([
                    newFilePath
                ]);

        }


        message.textContent =
            error.message ||
            "編集に失敗しました。";

    } finally {

        submitButton.disabled =
            false;

        submitButton.textContent =
            "変更を保存";

    }

}


function getStoragePathFromURL(
    value,
    bucket
) {

    if (!value) {

        return "";

    }


    try {

        const url =
            new URL(
                value
            );


        const marker =
            `/storage/v1/object/public/${bucket}/`;


        const index =
            url.pathname.indexOf(
                marker
            );


        if (
            index === -1
        ) {

            return "";

        }


        return decodeURIComponent(
            url.pathname.substring(
                index +
                marker.length
            )
        );

    } catch {

        return "";

    }

}


function getStoragePathFromValue(
    value,
    bucket
) {

    if (!value) {

        return "";

    }


    if (
        value.startsWith("http://") ||
        value.startsWith("https://")
    ) {

        return getStoragePathFromURL(
            value,
            bucket
        );

    }


    return value;

}



async function deleteTexture(
    texture
) {

    if (!isAdmin) {

        alert(
            "管理者のみ削除できます。"
        );

        return;

    }


    if (
        !texture ||
        !texture.id
    ) {

        alert(
            "削除対象のテクスチャが見つかりません。"
        );

        return;

    }


    const confirmed =
        confirm(
            `「${texture.name}」を削除しますか？\n\nこの操作は元に戻せません。`
        );


    if (!confirmed) {

        return;

    }


    try {



        const {
            data:
            userData,
            error:
            userError
        } =
            await supabaseClient.auth.getUser();


        const user =
            userData?.user;


        if (
            userError ||
            !user ||
            user.id !== ADMIN_USER_ID
        ) {

            throw new Error(
                "管理者としてログインしてください。"
            );

        }




        const {
            data:
            deletedRows,
            error:
            deleteError
        } =
            await supabaseClient
                .from("textures")
                .delete()
                .eq(
                    "id",
                    texture.id
                )
                .select();


        if (deleteError) {

            throw new Error(
                "Databaseから削除できませんでした: " +
                deleteError.message
            );

        }


        if (
            !deletedRows ||
            deletedRows.length === 0
        ) {

            throw new Error(
                "削除できませんでした(権限がないか、すでに削除されています)"
            );

        }



        if (
            texture.image_url
        ) {

            const imagePath =
                getStoragePathFromURL(
                    texture.image_url,
                    IMAGE_BUCKET
                );


            if (
                imagePath
            ) {

                const {
                    error:
                    imageDeleteError
                } =
                    await supabaseClient.storage
                        .from(IMAGE_BUCKET)
                        .remove([
                            imagePath
                        ]);


                if (imageDeleteError) {

                    console.warn(
                        "画像ファイルの削除に失敗:",
                        imageDeleteError
                    );

                }

            }

        }



        if (
            texture.file_url
        ) {

            const filePath =
                getStoragePathFromValue(
                    texture.file_url,
                    FILE_BUCKET
                );


            if (
                filePath
            ) {

                const {
                    error:
                    fileDeleteError
                } =
                    await supabaseClient.storage
                        .from(FILE_BUCKET)
                        .remove([
                            filePath
                        ]);


                if (fileDeleteError) {

                    console.warn(
                        "テクスチャファイルの削除に失敗:",
                        fileDeleteError
                    );

                }

            }

        }




        selectedTexture =
            null;


        await loadTextures();


        alert(
            "テクスチャを削除しました。"
        );


    } catch (error) {

        console.error(
            "Delete error:",
            error
        );


        alert(
            error.message ||
            "テクスチャの削除に失敗しました。"
        );

    }

}




function scrollToTextures() {

    if (
        elementExists(textureSection)
    ) {

        textureSection.scrollIntoView({
            behavior:
                "smooth"
        });

    }

}




document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !==
            "Escape"
        ) {

            return;

        }


        if (
            textureModal &&
            textureModal.classList.contains(
                "active"
            )
        ) {

            closeTextureDetails();

        }


        if (
            loginModal &&
            loginModal.classList.contains(
                "active"
            )
        ) {

            closeLoginModalFunction();

        }


        if (
            termsModal &&
            termsModal.classList.contains(
                "active"
            )
        ) {

            closeTermsModalFunction();

        }


        if (
            privacyModal &&
            privacyModal.classList.contains(
                "active"
            )
        ) {

            closePrivacyModalFunction();

        }


        const editModal =
            document.getElementById(
                "editTextureModal"
            );


        if (
            editModal &&
            editModal.classList.contains(
                "active"
            )
        ) {

            closeEditModal();

        }

    }
);

if (languageToggle) {
    languageToggle.addEventListener("click", function () {
        setLanguage(currentLanguage === "ja" ? "en" : "ja");
    });
}

applyTranslations();
initializeApp();
