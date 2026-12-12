const puppeteer = require("puppeteer-core");
const chromium = require("@sparticuz/chromium");
const chalk = require("chalk");

// Configuração dos 15 sites com seletores atualizados (Dezembro 2026)
// A maioria dos sites migrou para o novo layout com IDs lv-username / lv-password / lv-submit
const sitesConfig = [
    { 
        name: "birtakipci", 
        baseUrl: "https://birtakipci.com", 
        loginUrl: "https://birtakipci.com/member",
        sendFollowerUrl: "https://birtakipci.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "takipcimax", 
        baseUrl: "https://takipcimax.com", 
        loginUrl: "https://takipcimax.com/login",
        sendFollowerUrl: "https://takipcimax.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "takipciking", 
        baseUrl: "https://takipciking.net", 
        loginUrl: "https://takipciking.net/login",
        sendFollowerUrl: "https://takipciking.net/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "takipcizen", 
        baseUrl: "https://takipcizen.com", 
        loginUrl: "https://takipcizen.com/login",
        sendFollowerUrl: "https://takipcizen.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "hepsitakipci", 
        baseUrl: "https://hepsitakipci.com", 
        loginUrl: "https://hepsitakipci.com/member",
        sendFollowerUrl: "https://hepsitakipci.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "instamoda", 
        baseUrl: "https://instamoda.org", 
        loginUrl: "https://instamoda.org/login",
        sendFollowerUrl: "https://instamoda.org/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "fastfollow", 
        baseUrl: "https://fastfollow.in", 
        loginUrl: "https://fastfollow.in/member",
        sendFollowerUrl: "https://fastfollow.in/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "takipcikrali", 
        baseUrl: "https://takipcikrali.com", 
        loginUrl: "https://takipcikrali.com/login",
        sendFollowerUrl: "https://takipcikrali.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "takipcitime", 
        baseUrl: "https://takipcitime.com", 
        loginUrl: "https://takipcitime.com/login",
        sendFollowerUrl: "https://takipcitime.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "medyahizmeti", 
        baseUrl: "https://medyahizmeti.com", 
        loginUrl: "https://medyahizmeti.com/member",
        sendFollowerUrl: "https://medyahizmeti.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    { 
        name: "takipcikutusu", 
        baseUrl: "https://takipcikutusu.com", 
        loginUrl: "https://takipcikutusu.com/member",
        sendFollowerUrl: "https://takipcikutusu.com/tools/send-follower",
        selectors: {
            username: 'input#username',
            password: 'input[type="password"]',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "login_insta",
        loginButtonText: "Giriş yap",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "ajax"
    },
    {
        name: "takipcitime_net",
        baseUrl: "https://takipcitime.net",
        loginUrl: "https://takipcitime.net/login",
        sendFollowerUrl: "https://takipcitime.net/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    {
        name: "followersize",
        baseUrl: "https://followersize.com",
        loginUrl: "https://followersize.com/member",
        sendFollowerUrl: "https://followersize.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    {
        name: "takipcivar",
        baseUrl: "https://takipcivar.net",
        loginUrl: "https://takipcivar.net/0a7165fd2e8df1041509358a779e5f325edd4d19",
        sendFollowerUrl: "https://takipcivar.net/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    },
    {
        name: "takipcibase",
        baseUrl: "https://takipcibase.com",
        loginUrl: "https://takipcibase.com/login",
        sendFollowerUrl: "https://takipcibase.com/tools/send-follower",
        selectors: {
            username: 'input#lv-username',
            password: 'input#lv-password',
            credit: 'a[href*="follower"] span',
            targetUsername: 'input[name="username"]',
            followerCount: 'input[name="adet"]'
        },
        loginButtonId: "lv-submit",
        loginButtonText: "Login",
        findUserButtonText: "FİND USER",
        startButtonId: "formTakipSubmitButton",
        startButtonText: ["Takibi Başlat", "Gönderimi Başlat", "Start"],
        loginType: "standard"
    }
];

class Logger {
    static info(site, message) {
        console.log(chalk.blue(`[${new Date().toLocaleTimeString()}]`) + chalk.cyan(` [${site}] `) + chalk.white(message));
    }
    
    static success(site, message) {
        console.log(chalk.blue(`[${new Date().toLocaleTimeString()}]`) + chalk.green(` [${site}] ✓ `) + chalk.white(message));
    }
    
    static error(site, message) {
        console.log(chalk.blue(`[${new Date().toLocaleTimeString()}]`) + chalk.red(` [${site}] ✗ `) + chalk.white(message));
    }
    
    static warning(site, message) {
        console.log(chalk.blue(`[${new Date().toLocaleTimeString()}]`) + chalk.yellow(` [${site}] ⚠ `) + chalk.white(message));
    }
    
    static header(message) {
        console.log(chalk.keyword("magenta").bold("\n" + "=".repeat(60)));
        console.log(chalk.hex("#FF00FF").bold(message));
        console.log(chalk.hex("#FF00FF")("=".repeat(60) + "\n"));
    }
    
    static stats(stats) {
        console.log(chalk.keyword("magenta").bold("\n" + "=".repeat(60)));
        console.log(chalk.hex("#FF00FF").bold("ESTATÍSTICAS FINAIS"));
        console.log(chalk.hex("#FF00FF").bold("=".repeat(60)));
        console.log(chalk.green(`✓ Sites com sucesso: ${stats.success}`));
        console.log(chalk.red(`✗ Sites com erro: ${stats.error}`));
        console.log(chalk.yellow(`⚠ Sites pulados: ${stats.skipped}`));
        console.log(chalk.blue(`📊 Total de sites: ${stats.total}`));
        console.log(chalk.cyan(`📈 Taxa de sucesso: ${((stats.success / stats.total) * 100).toFixed(1)}%`));
        console.log(chalk.hex("#FF00FF")("=".repeat(60) + "\n"));
    }
}

class MultiSiteAutomation {
    constructor(username, password) {
        this.credentials = {
            username: username,
            password: password
        };
        this.browser = null;
        this.page = null;
        this.currentSiteIndex = 0;
        this.sitesConfig = sitesConfig;
        this.stats = {
            success: 0,
            error: 0,
            skipped: 0,
            total: 0
        };
    }

    async initBrowser() {
        const isProduction = process.env.NODE_ENV === 'production' || process.env.RENDER;
        
        let browserOptions;
        
        if (isProduction) {
            browserOptions = {
                args: [
                    ...chromium.args,
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-first-run',
                    '--no-zygote',
                    '--single-process',
                    '--disable-gpu'
                ],
                defaultViewport: chromium.defaultViewport,
                executablePath: await chromium.executablePath(),
                headless: chromium.headless,
                ignoreHTTPSErrors: true,
            };
        } else {
            browserOptions = {
                headless: "new",
                executablePath: await chromium.executablePath(),
                args: [
                    ...chromium.args,
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-first-run',
                    '--no-zygote',
                    '--single-process',
                    '--disable-gpu'
                ]
            };
        }

        this.browser = await puppeteer.launch({
            ...browserOptions,
            protocolTimeout: 120000
        });
        this.page = await this.browser.newPage();
        await this.page.setViewport({ width: 1366, height: 768 });
        
        // User-Agent realista ajuda a evitar alguns bloqueios
        await this.page.setUserAgent(
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        );
        
        this.page.setDefaultTimeout(60000);
        this.page.setDefaultNavigationTimeout(0);
    }

    async closeBrowser() {
        if (this.browser) {
            await this.browser.close();
        }
    }

    async login(siteConfig) {
        try {
            Logger.info(siteConfig.name, "Iniciando processo de login...");

            Logger.info(siteConfig.name, `Navegando para: ${siteConfig.loginUrl}`);
            await this.page.goto(siteConfig.loginUrl, { waitUntil: "networkidle2", timeout: 45000 });
            Logger.success(siteConfig.name, "Página de login carregada");

            // Aguarda o campo de usuário (novo layout lv- ou antigo)
            await this.page.waitForSelector(siteConfig.selectors.username, { visible: true, timeout: 20000 });
            
            // Limpa os campos antes de digitar (importante no novo layout)
            await this.page.click(siteConfig.selectors.username, { clickCount: 3 });
            await this.page.type(siteConfig.selectors.username, this.credentials.username, { delay: 40 });
            
            await this.page.click(siteConfig.selectors.password, { clickCount: 3 });
            await this.page.type(siteConfig.selectors.password, this.credentials.password, { delay: 40 });

            Logger.info(siteConfig.name, "Credenciais preenchidas, submetendo formulário...");
            
            // Prioridade 1: botão com ID específico (lv-submit ou login_insta)
            if (siteConfig.loginButtonId) {
                const btnSelector = `#${siteConfig.loginButtonId}`;
                await this.page.waitForSelector(btnSelector, { visible: true, timeout: 10000 });
                
                await Promise.all([
                    this.page.waitForNavigation({ waitUntil: "networkidle2", timeout: 60000 }).catch(() => {}),
                    this.page.click(btnSelector)
                ]);
            } 
            // Prioridade 2: tipo ajax antigo
            else if (siteConfig.loginType === "ajax") {
                const btnId = "login_insta";
                await this.page.click(`#${btnId}`);
            } 
            // Fallback: tenta submeter o form ou clicar no botão pelo texto
            else {
                const form = await this.page.$("form");
                if (form) {
                    await Promise.all([
                        this.page.waitForNavigation({ waitUntil: "networkidle2", timeout: 60000 }).catch(() => {}),
                        form.evaluate(f => f.submit())
                    ]);
                } else {
                    const loginButton = await this.page.evaluateHandle((text) => {
                        return Array.from(document.querySelectorAll("button")).find(b => 
                            b.textContent && b.textContent.trim().toLowerCase().includes(text.toLowerCase())
                        );
                    }, siteConfig.loginButtonText);

                    if (loginButton && loginButton.asElement()) {
                        await Promise.all([
                            this.page.waitForNavigation({ waitUntil: "networkidle2", timeout: 60000 }).catch(() => {}),
                            loginButton.asElement().click()
                        ]);
                    } else {
                        await this.page.keyboard.press('Enter');
                        await this.page.waitForNavigation({ waitUntil: "networkidle2", timeout: 60000 }).catch(() => {});
                    }
                }
            }

            // Aguarda o processamento do login (pode demorar até 2 minutos em alguns sites)
            Logger.info(siteConfig.name, "Aguardando confirmação do login (pode demorar)...");
            await new Promise(resolve => setTimeout(resolve, 10000));

            // Tenta acessar a página de envio para validar se o login persistiu
            Logger.info(siteConfig.name, "Tentando acessar página de envio após login...");
            await this.page.goto(siteConfig.sendFollowerUrl, { 
                waitUntil: "networkidle2", 
                timeout: 40000 
            }).catch(() => {});
            
            // Verificação simples se ainda está na tela de login
            const currentUrl = this.page.url();
            const content = await this.page.content();
            
            const stillOnLogin = 
                currentUrl.includes("/login") || 
                currentUrl.includes("/member") && content.includes("lv-username") ||
                (content.includes("Login") && content.includes("lv-password") && !content.includes("adet"));

            if (stillOnLogin) {
                Logger.error(siteConfig.name, "Login não persistiu ou caiu em verificação/challenge.");
                return false;
            }

            Logger.success(siteConfig.name, "Login e acesso à ferramenta confirmados!");
            return true;

        } catch (error) {
            Logger.error(siteConfig.name, `Erro durante o login: ${error.message}`);
            return false;
        }
    }

    async sendFollowers(siteConfig, targetUsername, followerCount = 500) {
        try {
            Logger.info(siteConfig.name, `Navegando para envio: ${siteConfig.sendFollowerUrl}`);
            await this.page.goto(siteConfig.sendFollowerUrl, { waitUntil: "networkidle2", timeout: 40000 });

            // Aguarda o campo de username do alvo
            await this.page.waitForSelector(siteConfig.selectors.targetUsername, { visible: true, timeout: 20000 });
            
            // Limpa e preenche o username alvo
            await this.page.click(siteConfig.selectors.targetUsername, { clickCount: 3 });
            await this.page.type(siteConfig.selectors.targetUsername, targetUsername, { delay: 40 });

            Logger.info(siteConfig.name, `Buscando usuário: ${targetUsername}`);
            
            // Tenta clicar no botão "FIND USER"
            const findUserBtn = await this.page.evaluateHandle((text) => {
                const buttons = Array.from(document.querySelectorAll("button, input[type='submit'], a.btn, .btn"));
                return buttons.find(b => {
                    const txt = (b.textContent || b.value || "").toUpperCase();
                    return txt.includes(text.toUpperCase()) || txt.includes("FIND") || txt.includes("ARA") || txt.includes("BUSCAR");
                });
            }, siteConfig.findUserButtonText);

            if (findUserBtn && findUserBtn.asElement()) {
                await Promise.all([
                    this.page.waitForNavigation({ waitUntil: "networkidle2", timeout: 30000 }).catch(() => {}),
                    findUserBtn.asElement().click()
                ]);
            } else {
                // Fallback: pressiona Enter
                await this.page.keyboard.press('Enter');
                await this.page.waitForNavigation({ waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
            }

            // Aguarda o campo de quantidade
            await this.page.waitForSelector(siteConfig.selectors.followerCount, { visible: true, timeout: 20000 });
            
            // Preenche a quantidade de forma mais robusta
            await this.page.evaluate((sel, count) => {
                const input = document.querySelector(sel);
                if (input) {
                    input.focus();
                    input.value = '';
                    input.value = count.toString();
                    // Dispara eventos para frameworks que escutam input/change
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }, siteConfig.selectors.followerCount, followerCount);

            Logger.info(siteConfig.name, `Iniciando envio de ${followerCount} seguidores...`);

            let startClicked = false;

            // Tenta pelo ID do botão de start
            if (siteConfig.startButtonId) {
                const startBtn = await this.page.$(`#${siteConfig.startButtonId}`);
                if (startBtn) {
                    await startBtn.click();
                    startClicked = true;
                }
            }

            // Fallback: procura pelo texto do botão
            if (!startClicked) {
                const startBtnText = await this.page.evaluateHandle((texts) => {
                    const buttons = Array.from(document.querySelectorAll("button, input[type='submit'], .btn"));
                    return buttons.find(b => {
                        const txt = (b.textContent || b.value || "").toUpperCase();
                        return texts.some(t => txt.includes(t.toUpperCase()));
                    });
                }, siteConfig.startButtonText);

                if (startBtnText && startBtnText.asElement()) {
                    await startBtnText.asElement().click();
                    startClicked = true;
                }
            }

            if (startClicked) {
                Logger.success(siteConfig.name, "Envio iniciado com sucesso!");
                // Aguarda um tempo para o envio processar
                await new Promise(resolve => setTimeout(resolve, 12000));
                return true;
            } else {
                throw new Error("Não foi possível encontrar o botão de início de envio.");
            }

        } catch (error) {
            Logger.error(siteConfig.name, `Erro durante envio de seguidores: ${error.message}`);
            return false;
        }
    }

    async processSite(siteConfig, targetUsername, followerCount) {
        this.stats.total++;
        try {
            Logger.header(`SITE: ${siteConfig.name.toUpperCase()}`);
            
            const logged = await this.login(siteConfig);
            if (!logged) { 
                this.stats.error++; 
                return false; 
            }
            
            const sent = await this.sendFollowers(siteConfig, targetUsername, followerCount);
            if (sent) { 
                this.stats.success++; 
                return true; 
            } else { 
                this.stats.error++; 
                return false; 
            }
        } catch (e) {
            Logger.error(siteConfig.name, `Erro inesperado: ${e.message}`);
            this.stats.error++;
            return false;
        }
    }

    async runOneCycle(targetUsername, followerCount) {
        await this.initBrowser();
        
        for (const site of this.sitesConfig) {
            await this.processSite(site, targetUsername, followerCount);
            // Delay entre sites: 20 minutos
            await new Promise(r => setTimeout(r, 20 * 60 * 1000));
        }
        
        Logger.stats(this.stats);
        await this.closeBrowser();
    }
}

module.exports = MultiSiteAutomation;
