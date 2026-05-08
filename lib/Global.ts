//To Provide Test Data & Objects/ elements related to whole application
import {Page} from "@playwright/test";
export class Global {
   constructor(public page : Page) {
    this.page = page;
    } 
//*************Test Data*************** */
public url : string = "https://ctcorphyd.com/SureshIT/login.php";
public username : string = "sureshit";
public password : string = "sureshit"
public emp_firstname : string = "SureshIT";
public emp_lastname : string = "Hyderabad";
//***********Objects/ELements********** */
public textbox_loginname = "//input[@name='txtUserName']";
public textbox_password = "//input[@name='txtPassword']";
public button_login = "//input[@value='Login']"
public link_logout = "//a[text()='Logout']";
public frame_empinfo = "//iframe[@id='rightMenu']";
public button_add = "//input[@value='Add']";
public textbox_emp_firstname = "//input[@name='txtEmpFirstName']"
public textbox_emp_lastname = "//input[@name='txtEmpLastName']";
public button_save = "//input[@value='Save']";
}