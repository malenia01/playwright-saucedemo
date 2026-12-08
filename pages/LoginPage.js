class LoginPage{

    constructor(page){
        this.page = page;
        this.baseURL = process.env.BASE_URL;

        //Locators
        this.usernameInput = this.page.getByPlaceholder('USERNAME');
        this.passwordInput = this.page.getByPlaceholder('PASSWORD');
        this.loginButton = this.page.getByRole('button', {name : 'Login'});
        
    }

    async open(){
        console.log(`Opening base URL: ${this.baseURL}`);
        await this.page.goto(this.baseURL);
        console.log(`Landing page open successfully`);
    }

    async login(username,password){

          await this.usernameInput.fill(username);
          await this.passwordInput.fill(password);
          
          await this.loginButton .click();
    }

}

module.exports = {LoginPage};