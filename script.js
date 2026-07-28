const btnAll = document.getElementById("btn-all-extension");
const btnActive = document.getElementById("btn-active-extension");
const btnInActive = document.getElementById("btn-inactive-extension");
const btnList = document.querySelectorAll(".btn-list");

const themeChangeBtn = document.getElementById("theme-change-btn");
const body = document.querySelector("body");
const browseBar = document.querySelector(".browse-bar");
const darkSwitchBtn = document.querySelector(".dark-switch-btn");
const lightSwitchBtn = document.querySelector(".light-switch-btn");
const whiteText = document.getElementById("white-text");
const extensionName = document.querySelector(".extension-section-head");

// for all h3 and p

let isThemeLight = true;

// extension class main
const extensionList = document.querySelector(".extension-list");

const extension = document.querySelectorAll("extension");

let isAllExtentsion = true;
// let isActiveExtentsion = false;
// let isInActiveExtentsion = false;

// JSON fetch

// fetch("./data.JSON")
//   .then((res) => res.json())
//   .then((data) => {
//     // console.log(data);

//   });

// activelist

window.addEventListener("load", () => {
  //   ALl extension
  if (isAllExtentsion) {
    btnAll.classList.add("active-list");

    if (
      btnActive.classList.contains("active-list") ||
      btnInActive.classList.contains("active-list")
    ) {
      btnActive.classList.remove("active-list");
      btnInActive.classList.remove("active-list");
    }

    // JSON fetch
    fetch("./data.JSON")
      .then((res) => res.json())
      .then((data) => {
        data.forEach((dataElement) => {
          const singleExtension = document.createElement("div"); // single extension div element create
          singleExtension.className = "extension"; // single extension div class name

          const extensionRowDetails = document.createElement("div"); // single extension first row create
          extensionRowDetails.className = "extension-row-details"; // single extension first row class name

          const extensionLogo = document.createElement("div"); // create div element for logo
          const extensionImg = document.createElement("img"); // create img element for logo
          extensionImg.src = dataElement.logo; // img src from data element
          extensionImg.className = "extension-thumbnail"; // img class name
          extensionLogo.appendChild(extensionImg); // append img element to logo div
          extensionRowDetails.appendChild(extensionLogo); // append logo to first row

          const extensionDescription = document.createElement("div"); // extension description text div
          extensionDescription.className = "extension-description";

          const extensionName = document.createElement("h3"); // extension name
          const extenstionText = document.createElement("p"); // extension description

          extensionName.textContent = dataElement.name;
          extenstionText.textContent = dataElement.description;
          extensionDescription.appendChild(extensionName);
          extensionDescription.appendChild(extenstionText);

          // second row in single extension
          const extensionStat = document.createElement("div"); // extension stat row
          extensionStat.className = "extension-stat";
          const btnRemove = document.createElement("button");
          btnRemove.className = "btn-remove";
          btnRemove.innerText = "Remove";

          const toggleBtn = document.createElement("div");
          toggleBtn.className = "toggle-btn";
          // if ()
          if (dataElement.isActive == true) {
            toggleBtn.classList.add("active-extension");
          }
          if (dataElement.isActive == false) {
            toggleBtn.classList.add("inactive-extension");
          }
          const toggleCircle = document.createElement("div");
          toggleCircle.className = "toggle-circle";

          if (dataElement.isActive){
            toggleCircle.classList.add('active-toggle')
          }
          else if (dataElement.isActive == false){
            toggleCircle.classList.add('inactive-toggle')
          }
          



          toggleBtn.appendChild(toggleCircle);

          extensionStat.appendChild(btnRemove);
          extensionStat.appendChild(toggleBtn);

          extensionRowDetails.appendChild(extensionDescription);
          singleExtension.appendChild(extensionRowDetails);
          singleExtension.append(extensionStat);
          extensionList.appendChild(singleExtension);

          // toggle btn
          toggleBtn.addEventListener("click", () => {
            // toggleCircle.classList.toggle("toggleAnim");
            if (dataElement.isActive){
              toggleCircle.classList.toggle('toggleActive')
            }
            if (dataElement.isActive==false){
              toggleCircle.classList.toggle('toggleInActive')
            }

            if (toggleBtn.classList.contains("active-extension")) {
              toggleBtn.classList.remove("active-extension");
              toggleBtn.classList.add("inactive-extension");
            } else if (toggleBtn.classList.contains("inactive-extension")) {
              toggleBtn.classList.remove("inactive-extension");
              toggleBtn.classList.add("active-extension");
            }
          });

          // show extension based on all active or inactive status
          // using remove extension class // display none
          btnAll.addEventListener("click", () => {
            singleExtension.classList.remove("remove-extension");

            if (
              btnActive.classList.contains("active-list") ||
              btnInActive.classList.contains("active-list")
            ) {
              btnAll.classList.add("active-list");
              btnInActive.classList.remove("active-list");
              btnActive.classList.remove("active-list");
            }
          });

          btnActive.addEventListener("click", () => {
            singleExtension.classList.remove("remove-extension");
            if (dataElement.isActive != true) {
              singleExtension.classList.add("remove-extension");
            }

            if (
              btnAll.classList.contains("active-list") ||
              btnInActive.classList.contains("active-list")
            ) {
              btnActive.classList.add("active-list");
              btnAll.classList.remove("active-list");
              btnInActive.classList.remove("active-list");
            }
          });

          btnInActive.addEventListener("click", () => {
            singleExtension.classList.remove("remove-extension");
            if (dataElement.isActive == true) {
              singleExtension.classList.add("remove-extension");
            }
            if (
              btnAll.classList.contains("active-list") ||
              btnActive.classList.contains("active-list")
            ) {
              btnInActive.classList.add("active-list");
              btnAll.classList.remove("active-list");
              btnActive.classList.remove("active-list");
            }
          });
        });
      });
  }
});

// theme change btn
themeChangeBtn.addEventListener("click", () => {
  if (isThemeLight) isThemeLight = false;
  else isThemeLight = true;

  body.classList.toggle("active-dark"); // body color
  browseBar.classList.toggle("active"); // browse bar color
  darkSwitchBtn.classList.toggle("active"); // dark btn color
  lightSwitchBtn.classList.toggle("active"); // light btn color
  whiteText.classList.toggle("white-text"); // logo text color change
  extensionName.classList.toggle("dark-white"); // extension head text color

  if (isThemeLight == false) {
    btnList.forEach((element) => {
      element.classList.add("dark-active");
    });
  } else {
    btnList.forEach((element) => {
      element.classList.remove("dark-active");
    });
  }

  // for each extension box
  for (let i = 0; i < extensionList.children.length; i++) {
    extensionList.children[i].classList.toggle("dark-box");
  }

  // for all h3
  for (let i = 0; i < extensionList.children.length; i++) {
    extensionList.children[
      i
    ].childNodes[0].children[1].childNodes[0].classList.toggle("dark-white");
  }

  // for all p
  for (let i = 0; i < extensionList.children.length; i++) {
    extensionList.children[
      i
    ].childNodes[0].children[1].childNodes[1].classList.toggle("dark-gray");
  }
});
