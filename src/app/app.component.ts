import { Component } from "@angular/core";
import { Header } from "./layout/header/header";
import { Page } from "./layout/page/page";
import { Toast } from "./shared/components/toast/toast";

@Component({
  selector: "app-root",
  standalone: true,
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
  imports:[Header, Page, Toast]
})
export class AppComponent {}
