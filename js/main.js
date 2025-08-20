$(".contact").on({
  mouseenter: function () {
    $(".plus1").css({
      transform: "rotate(90deg)",
    });
  },
  mouseleave: function () {
    $(".plus1").css({
      transform: "rotate(-90deg)",
    });
  },
});
$(".subscribe").on({
  mouseenter: function () {
    $(".plus1").css({
      transform: "rotate(90deg)",
    });
  },
  mouseleave: function () {
    $(".plus1").css({
      transform: "rotate(-90deg)",
    });
  },
});

$(".circle1").on({
  mouseenter: function () {
    $(this).css({
      transform: "scale(0.8)",
    });
  },
  mouseleave: function () {
    $(this).css({
      transform: "scale(1)",
    });
  },
});
$(".circle2").on({
  mouseenter: function () {
    $(this).css({
      transform: "scale(0.8)",
    });
  },
  mouseleave: function () {
    $(this).css({
      transform: "scale(1)",
    });
  },
});

async function menusm() {
  let data = await fetch("http://localhost:2000/menusm");
  let res = await data.json();
  let menusm = "";
  res.forEach((elem, index) => {
    menusm += `
            <li class="menusm">
  <a href="${elem.link}">${elem.name}</a>
  <i class="${elem.class}"></i>
</li>
            `;
  });

  document.querySelector("main>div.menusm>ul").innerHTML = menusm;
}
menusm();

async function smenu1() {
  let data = await fetch("http://localhost:2000/smenu1");
  let res = await data.json();
  let smenu1 = "";
  res.forEach((elem, index) => {
    smenu1 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu1>ul").innerHTML = smenu1;
}
smenu1();

async function smenu2() {
  let data = await fetch("http://localhost:2000/smenu2");
  let res = await data.json();
  let smenu2 = "";
  res.forEach((elem, index) => {
    smenu2 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu2>ul").innerHTML = smenu2;
}

async function smenu3() {
  let data = await fetch("http://localhost:2000/smenu3");
  let res = await data.json();
  let smenu3 = "";
  res.forEach((elem, index) => {
    smenu3 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu3>ul").innerHTML = smenu3;
}
smenu3();
async function smenu4() {
  let data = await fetch("http://localhost:2000/smenu4");
  let res = await data.json();
  let smenu4 = "";
  res.forEach((elem, index) => {
    smenu4 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu4>ul").innerHTML = smenu4;
}
smenu4();

async function smenu5() {
  let data = await fetch("http://localhost:2000/smenu5");
  let res = await data.json();
  let smenu5 = "";
  res.forEach((elem, index) => {
    smenu5 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu5>ul").innerHTML = smenu5;
}
smenu5();
async function smenu6() {
  let data = await fetch("http://localhost:2000/smenu6");
  let res = await data.json();
  let smenu6 = "";
  res.forEach((elem, index) => {
    smenu6 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu6>ul").innerHTML = smenu6;
}
smenu6();
async function smenu7() {
  let data = await fetch("http://localhost:2000/smenu7");
  let res = await data.json();
  let smenu7 = "";
  res.forEach((elem, index) => {
    smenu7 += `





  <li><a href="${elem.href}"> ${elem.name} </a></li>

            `;
  });

  document.querySelector(".smenu7>ul").innerHTML = smenu7;
}
smenu7();

async function footersm() {
  let data = await fetch("http://localhost:2000/footer");
  let res = await data.json();
  let footerHTML = "";

  res.forEach((element) => {
    let linksHTML = "";

    Object.entries(element).forEach(([key, value]) => {
      if (key.startsWith("a")) {
        linksHTML += `<a href="#" >${value}</a>`;
      }
    });

    footerHTML += `
      <ul class="mb-10">
        <li>
        <div>
          <span class="font-bold text-white block mb-3 text-[14px]">${element.span}</span>
<i class="${element.class}"></i>
          </div>
          ${linksHTML}
        </li>
      </ul>
    `;
  });

  let footersm = document.querySelector("div.sign");

  footersm.insertAdjacentHTML("afterend", footerHTML);
}

footersm();

async function footerlg() {
  let data = await fetch("http://localhost:2000/footer");
  let res = await data.json();
  let footerHTML = "";

  res.forEach((element) => {
    let linksHTML = "";

    Object.entries(element).forEach(([key, value]) => {
      if (key.startsWith("a")) {
        linksHTML += `<a href="#" >${value}</a>`;
      }
    });

    footerHTML += `
      <ul class="  ul-footer   mb-10">
        <li>
        <div>
          <span class="font-bold text-white block mb-3 text-[14px]">${element.span}</span>

          </div>
          ${linksHTML}
        </li>
      </ul>
    `;
  });

  let footerlg = document.querySelector("div.footerlg");

  footerlg.insertAdjacentHTML("afterbegin", footerHTML);
}

footerlg();

//important
$(document).on(
  {
    click: function () {
      $(this).closest("li").find("i").toggleClass("addi");
    },
  },
  ".footersm > ul > li > div"
);

$(document).on(
  {
    click: function () {
      $(this).closest("li").find("a").toggleClass("adda");
    },
  },
  ".footersm > ul > li > div"
);

$(".threelines1").on("click", function () {
  $(".menusm").addClass("menusmm");
});



$(document).ready(function () {
  $(".threelines2").on("click", function () {
    
    $(".backdrop").fadeIn();
  });

  $(".circle2").on("click", function () {
    console.log("❌ circle1 کلیک شد"); 
    $(".backdrop").fadeOut();
  });
});





$(".circle1").on("click", function () {
  $(".menusm").removeClass("menusmm");
});

async function menulg() {
  let data = await fetch("http://localhost:2000/menusm");
  let res = await data.json();
  let menulg = "";
  res.forEach((elem, index) => {
    menulg += `
            <li class="menulg">
  <a href="${elem.link}">${elem.name}</a>
  <i class="${elem.class}"></i>
</li>
            `;
  });

  document.querySelector("main>div.menmen>div.menulg>ul").innerHTML = menulg;
}
menulg();

$(".threelines2").on("click", function () {
  $(".menulg").addClass("menulgg");
});

$(".circle2").on("click", function () {
  $(".menulg").removeClass("menulgg");
  $(".smenu1").addClass("smenunactive");
  $(".smenu2").addClass("smenunactive");
  $(".smenu3").addClass("smenunactive");
  $(".smenu4").addClass("smenunactive");
  $(".smenu5").addClass("smenunactive");
  $(".smenu6").addClass("smenunactive");
  $(".smenu7").addClass("smenunactive");
 
});

//important
$(document).on(
  {
    mouseenter: function () {
      $(this).next("i").css({
        transform: "translateX(7px)",
        opacity: "1",
      });
    },
    mouseleave: function () {
      $(this).next("i").css({
        transform: "translateX(1px)",
        opacity: "0",
      });
    },
  },
  "li.menulg > a"
);

$(".sticky1>div.a>a").on({
  mouseenter: function () {
    $(this).css({
      transform: "scale(0.8)",
    });
  },
  mouseleave: function () {
    $(this).css({
      transform: "scale(1)",
    });
  },
});
$(".gogoli").on({
  mouseenter: function () {
    $(this).css({
      transform: "scale(0.9)",
    });
  },
  mouseleave: function () {
    $(this).css({
      transform: "scale(1)",
    });
  },
});

async function img1() {
  let data = await fetch("http://localhost:2000/img1");
  let res = await data.json();
  let img1 = "";
  res.forEach((elem, index) => {
    img1 += `
      <div class="imgg">
<a href="">
<div>
<img src="${elem.src}" alt="${elem.alt}" >
</div>
<span class="">${elem.span}</span>
</a>

</div>

    `;
  });

  document.querySelector(".curatesm").innerHTML += img1;
}

img1();

async function img2() {
  let data = await fetch("http://localhost:2000/img1");
  let res = await data.json();
  let img1 = "";
  res.forEach((elem, index) => {
    img1 += `

      <div class="imgg">
<a href="">
<div>
<img src="${elem.src}" alt="${elem.alt}" >
</div>
<span class="">${elem.span}</span>
</a>
</div>

    `;
  });

  document.querySelector(".curatelg").innerHTML += img1;
}

img2();

$(document).on(
  {
    mouseenter: function () {
      $(this).css({ transform: "scale(0.9)" });
    },
    mouseleave: function () {
      $(this).css({ transform: "scale(1)" });
    },
  },
  "div.imgg>a>div>img"
);

$(".img2>a:nth-of-type(2)").on({
  mouseenter: function () {
    $(this).css({
      transform: "scale(0.9)",
    });
  },
  mouseleave: function () {
    $(this).css({
      transform: "scale(1)",
    });
  },
});

let ofseth1 = $("h1").offset().top - 500;
let ofseth2 = $("h2").offset().top - 5;
let ofsetspan = $(".span2").offset().top + 230;
let ofsetp = $(".p2").offset().top + 230;
let ofseta2 = $(".img2 > a:nth-of-type(2)").offset().top - 100;
let ofseth4 = $("h4").offset().top + 150;

$(window).on("scroll", function () {
  let st = $(this).scrollTop();

  if (st >= ofseth1) {
    $("h1").addClass("add");
  }
  if (st >= ofseth2) {
    $("h2").addClass("add2");
  }
  if (st >= ofseta2) {
    $(".img2 > a:nth-of-type(2)").addClass("add3");
  }
  if (st >= ofsetspan) {
    $(".span2").addClass("add4");
  }
  if (st >= ofsetp) {
    $(".p2").addClass("add4");
  }
  if (st >= ofseth4) {
    $("h4").addClass("add5");
  }
});

$(".country").on({
  mouseenter: function () {
    $(".lin2").addClass("borderadd");
  },
  mouseleave: function () {
    $(".lin2").removeClass("borderadd");
  },
});

$("#Input1").on({
  click: function () {
    $("span.input1").addClass("addinput1");
  },
});

$(document).on("click", function (e) {
  if (
    !$(e.target).is("#Input2") &&
    !$(e.target).is("#Input1") &&
    !$(e.target).is("span.input1") &&
    !$(e.target).is("span.input2") &&
    !$.contains($("#Input1")[0], e.target)
  ) {
    $("span.input1").removeClass("addinput1");
  }
});

$("#Input2").on({
  click: function () {
    $("span.input2").addClass("addinput1");
  },
});

$(document).on("click", function (e) {
  if (
    !$(e.target).is("#Input1") &&
    !$(e.target).is("#Input2") &&
    !$(e.target).is("span.input2") &&
    !$(e.target).is("span.input1") &&
    !$.contains($("#Input2")[0], e.target)
  ) {
    $("span.input2").removeClass("addinput1");
  }
});

$("#Input4").on({
  click: function () {
    $("span.input4").addClass("addinput1");
  },
});

$(document).on("click", function (e) {
  if (
    !$(e.target).is("#Input4") &&
    !$(e.target).is("span.input4") &&
    !$.contains($("#Input4")[0], e.target)
  ) {
    $("span.input4").removeClass("addinput1");
  }
});

$("#Input3").on({
  click: function () {
    $("span.input3").addClass("addinput1");
  },
});

$(document).on("click", function (e) {
  if (
    !$(e.target).is("#Input3") &&
    !$(e.target).is("span.input3") &&
    !$.contains($("#Input3")[0], e.target)
  ) {
    $("span.input3").removeClass("addinput1");
  }
});

$(document).on(
  {
    click: function () {
      $(".smenu1").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(2)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu1").removeClass("smenuactive");
    },
  },
  ".back"
);

$(document).on(
  {
    click: function () {
      $(".smenu2").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(3)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu2").removeClass("smenuactive");
    },
  },
  ".back"
);

$(document).on(
  {
    click: function () {
      $(".smenu3").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(4)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu3").removeClass("smenuactive");
    },
  },
  ".back"
);

$(document).on(
  {
    click: function () {
      $(".smenu4").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(5)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu4").removeClass("smenuactive");
    },
  },
  ".back"
);
$(document).on(
  {
    click: function () {
      $(".smenu5").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(6)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu5").removeClass("smenuactive");
    },
  },
  ".back"
);
$(document).on(
  {
    click: function () {
      $(".smenu6").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(7)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu6").removeClass("smenuactive");
    },
  },
  ".back"
);
$(document).on(
  {
    click: function () {
      $(".smenu7").addClass("smenuactive");
    },
  },
  ".menulg>ul>li:nth-of-type(8)>a"
);
$(document).on(
  {
    click: function () {
      $(".smenu7").removeClass("smenuactive");
    },
  },
  ".back"
);
