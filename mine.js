var btn = document.getElementById("btn");
btn.addEventListener("click", count);
function count() {
  var countbox = document.getElementById("count-box");
  var meter = document.getElementById("meter");
  var hot = document.getElementById("hot");
  var ventilation = document.getElementById("ventilation");
  var lrrigation = document.getElementById("lrrigation");
  let height =
    parseInt(document.getElementById("greenhouse-height").value, 10) || 0;
  let length =
    parseInt(document.getElementById("greenhouse-length").value, 10) || 0;
  let wedth =
    parseInt(document.getElementById("greenhouse-wedth").value, 10) || 0;
  let checkboxlist1 = document.getElementById("checkbox-list1").checked;
  let checkboxlist2 = document.getElementById("checkbox-list2").checked;
  let checkboxlist3 = document.getElementById("checkbox-list3").checked;
  let ridio = document.querySelector("input[name=radio]:checked").value || "";
  var allmetercube = length * wedth * height,
    allmeter = wedth * length,
    elementprice = 0,
    facilitiesprice = 0;
  if (height == "") {
    alert("لطفا ارتفاع را وارد کنید");
  } else if (wedth == "") {
    alert("لطفا عرض را وارد کنید ");
  } else if (length == "") {
    alert("لطفا طول را وارد کنید");
  } else {
    switch (ridio) {
      case "ch": {
        elementprice = 500000;
        break;
      }
      case "p": {
        elementprice = 200000;
        break;
      }
      case "i": {
        elementprice = 800000;
        break;
      }
    }
    if (checkboxlist1 == true) {
      facilitiesprice += 70000;
      hot.innerHTML = "هزینه گرمایش :" + " " + allmeter * 70000 + " " + "تومان";
    }
    if (checkboxlist2 == true) {
      facilitiesprice += 100000;
      lrrigation.innerHTML =
        "هزینه ابیاری:" + " " + allmeter * 100000 + " " + "تومان";
    }
    if (checkboxlist3 == true) {
      facilitiesprice += 50000;
      ventilation.innerHTML =
        "هزینه تهویه:" + " " + allmeter * 50000 + " " + "تومان";
    }
    var allelementprice = elementprice * allmetercube;
    var allfacilitiesprice = facilitiesprice * allmeter;
    console.log(allfacilitiesprice);
    countbox.innerHTML = allelementprice + allfacilitiesprice + " " + "تومان";
    meter.innerHTML = "متراژ کل :" + " " + allmeter + " " + "متر";
  }
}
