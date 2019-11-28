import { Component,ViewEncapsulation} from "@angular/core";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
  encapsulation:ViewEncapsulation.None
})
export class AppComponent {
  title = "Akshay";
  code: boolean = false;
  value = 0;

  validate(id) {
    console.log(id);
    if (id == "1234") {
      this.code = true;
    } else {
      alert("Invalid Code!");
    }
  }
  close() {
    this.code = false;
  }
  Done(value){
    console.log("VAL: ",value);
    window.alert("Wow!");
  }

  next(){
    this.value++;
    console.log("Val:", this.value);
  }
  start(){
    this.value= 0;
  }
}
