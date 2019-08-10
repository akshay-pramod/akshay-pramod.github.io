import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"]
})
export class AppComponent {
  title = "Akshay";
  code: boolean = false;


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
}
