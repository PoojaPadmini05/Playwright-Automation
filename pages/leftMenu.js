exports.LeftMenu = class LeftMenu{
    constructor(page){
        this.page = page
        this.dashboard = page.getByTestId('sidebar-link-dashboard')
    this.accounts = page.getByTestId('sidebar-link-accounts')
    this.transfer = page.getByTestId('sidebar-link-transfer')
    this.sendMoney = page.getByTestId('sidebar-link-send-money')
    this.billPay = page.getByTestId('sidebar-link-bill-pay')
    this.transactions = page.getByTestId('sidebar-link-transactions')
    this.applyLoan = page.getByTestId('sidebar-link-apply-loan')
    }
    async actionMenuItems(){
        await this.dashboard.click();
        await this.accounts.click();
        await this.sendMoney.click();
        await this.billPay.click();
        await this.transactions.click();
        await this.applyLoan.click();
    }
    

}