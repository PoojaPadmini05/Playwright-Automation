exports.LoginPage = class LoginPage{

    constructor(page){
        this.page = page
     this.username_textbox = page.getByTestId('login-username-input')
    this.password_textbox = page.getByTestId('login-password-input')
    this.login_button =page.getByTestId('login-submit-btn')    
    }
    async launchLoginPage(){
        await this.page.goto('https://qaplayground.com/bank/login')
    }    
    async doLogin(username, password){
        await this.username_textbox.fill(username);
        await this.password_textbox.fill(password);
        await this.login_button.click();
    }
}