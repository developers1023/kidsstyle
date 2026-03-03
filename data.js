const products = [
    {
        id: 1,
        name: "Джинсы детские синие",
        category: "одежда",
        price: 1899,
        image: "img/a.png",
        hoverImage: "img/b.png",
        colorImages: {
            "Синий": {
                main: "img/a.png",
                additional: ["img/c.png", "img/d.png"]
            },
            "Черный": {
                main: "img/dj.png",
                additional: ["img/dj2.png", "img/dj3.png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 15,
        colors: ["Синий", "Черный"],
        sizes: ["98", "104", "110", "116"],
        description: "Качественные джинсы для мальчика"
    },
    {
        id: 2,
        name: "Платье розовое с бантом",
        category: "одежда",
        price: 2499,
        image:"img/a1.png",
        hoverImage: "img/a2.png",
        additional: [
                    "img/a3.png",
                    "img/a4.png"
                ],
        age: "3-7",
        gender: "девочка",
        stock: 8,
        colors: ["Розовый"],
        sizes: ["104", "110", "116"],
        description: "Нарядное платье для девочки"
    },
    {
        id: 3,
        name: "Кроссовки детские",
        category: "обувь",
        price: 3299,
        image: "img/tt1.png",
        hoverImage: "img/tt2.png",
        colorImages: {
            "Синий": {
                main: "img/tt1.png",
                additional: [
                    "img/tt3.png",
                    "img/tt4.png"
                ]
            },
            "Зеленый": {
                main: "img/rr1.png",
                additional: [
                    "img/rr2.png",
                    "img/rr3.png",
                    "img/rr4.png"
                ]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 12,
        colors: ["Синий", "Зеленый"],
        sizes: ["28", "29", "30", "31", "32"],
        description: "Удобные кроссовки"
    },
    {
        id: 4,
        name: "Футболка с динозавром",
        category: "одежда",
        price: 899,
        image: "img/e.png",
        hoverImage: "img/f.png",
        age: "0-3",
        gender: "мальчик",
        stock: 20,
        sizes: ["80", "86", "92", "98"],
        description: "Мягкая футболка для малыша",
        additionalImages: [
            "img/g.png",
            "img/h.png"
        ]
    },
    {
        id: 5,
        name: "Куртка зимняя",
        category: "одежда",
        price: 4599,
        image: "img/kkk1.png",
        hoverImage: "img/kkk2.png",
        colorImages: {
            "Синий": {
                main: "img/kkk3.png",
                additional: [
                    "img/kkk4.png",
                ]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 6,
        colors: ["Синий"],
        sizes: ["56", "62", "68", "74","80"],
        description: "Теплая куртка"
    },
    {
        id: 6,
        name: "Пижама с мишками",
        category: "одежда",
        price: 1599,
        image: "img/zzz1.png",
        hoverImage: "img/zzz2.png",
        colorImages: {
            "Зеленый": {
                main: "img/zzz1.png",
                additional: [
                    "img/zzz2.png",
                    "img/zzz3.png"
                ]
            },
            "Синий": {
                main: "img/zzz1(2).png",
                additional: [
                    "img/zzz2(2).png",
                    "img/zzz3(2).png"
                ]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 18,
        colors: ["Зеленый", "Синий"],
        sizes: ["80", "86", "92", "98"],
        description: "Мягкая пижама"
    },
    {
        id: 7,
        name: "Сандали летние",
        category: "обувь",
        price: 2199,
        image: "img/b1.png",
        hoverImage: "img/b2.png",
        colorImages: {
            "Разноцветный": {
                main: "img/b1.png",
                additional: [
                    "img/b3.png",
                    "img/b4.png"
                ]
            },
            "Розовый": {
                main: "img/sand1.png",
                additional: [
                    "img/sand2.png",
                    "img/sand3.png"
                ]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 10,
        colors: ["Разноцветный", "Розовый"],
        sizes: ["26", "27", "28", "29", "30"],
        description: "Легкие сандали"
    },
    {
        id: 8,
        name: "Водолазка трикотажная",
        category: "одежда",
        price: 1299,
        image: "img/zx.png",
        hoverImage: "img/zx1.png",
        colorImages: {
            "Синий": {
                main: "img/zx1.png",
                additional: [
                    "img/zx2.png"
                ]
            },
        },
        age: "0-3",
        gender: "малыши",
        stock: 25,
        colors: ["Синий"],
        sizes: ["56", "62", "68", "74","80"],
        description: "Мягкая игрушка"
    },
    {
        id: 9,
        name: "Шапка вязаная",
        category: "аксессуары",
        price: 799,
        image: "img/y1(1).png",
        hoverImage: "img/y2(1).png",
        colorImages: {
            "Зеленый": {
                main: "img/y1(1).png",
                additional: [
                    "img/y3(1).png"
                ]
            },
            "Розовый": {
                main: "img/y1(2).png",
                additional: [
                    "img\y2(2).png",
                    "img\y3(2).png"
                ]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 15,
        colors: ["Зеленый", "Розовый"],
        sizes: ["48-50", "50-52"],
        description: "Теплая шапка"
    },
    {
        id: 10,
        name: "Рюкзак школьный",
        category: "аксессуары",
        price: 2899,
        image: "img/lm.png",
        hoverImage: "img/lm1.png",
        colorImages: {
            "Черный": {
                main: "img/lm.png",
                additional: ["img/lm2.png", "img/lm3.png"]
            },
            "Зеленый": {
                main: "img/ruk.png",
                additional: [ "img/ruk2.png", "img/ruk3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 7,
        colors: ["Черный","Зеленый"],
        sizes: ["универсальный"],
        description: "Стильный рюкзак"
    },
    {
        id: 11,
        name: "Ветровка демисезонная",
        category: "одежда",
        price: 2799,
        image: "img/m.png",
        hoverImage: "img/n.png",
        colorImages: {
            "Черный": {
                main: "img/pq.png",
                additional: ["img/o.png", "img/p.png"]
            },
            "Серый": {
                main: "img/vet.png",
                additional: ["img/vet2.png", "img/vet3.png", "img/vet4.png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 8,
        colors: ["Черный", "Серый"],
        sizes: ["98", "104", "110", "116"],
        description: "Легкая ветровка для прохладной погоды"
    },
    {
        id: 12,
        name: "Джемпер вязаный",
        category: "одежда",
        price: 2399,
        image: "img/u.png",
        hoverImage: "img/v.png",
        colorImages: {
            "Бежевый": {
                main: "img/u.png",
                additional: ["img/v.png", "img/w.png", "img/x.png"]
            },
            "Черный": {
                main: "img/q.png",
                additional: ["img/t.png", "img/s.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 5,
        colors: ["Бежевый", "Черный"],
        sizes: ["122", "128", "134"],
        description: "Теплый вязаный джемпер с высоким воротом"
    },
    {
        id: 13,
        name: "Комбинезон",
        category: "одежда",
        price: 2199,
        image: "img/ab.png",
        hoverImage: "img/ab1.png",
        colorImages: {
            "Серый": {
                main: "img/ab.png",
                additional: ["img/ab1.png", "img/ab2.png", "img/ab3.png"]
            },
            "Синий": {
                main: "img/y.png",
                additional: ["img/z.png", "img/z1.png"]
            }
        },
        age: "0-3",
        gender: "мальчик",
        stock: 10,
        colors: ["Серый", "Синий"],
        sizes: ["68", "74", "80"],
        description: "Удобный комбинезон на кнопках"
    },
    {
        id: 14,
        name: "Жилетка утепленная",
        category: "одежда",
        price: 1899,
        image: "img/cd.png",
        hoverImage: "img/cd1.png",
        colorImages: {
            "Желтый": {
                main: "img/cd.png",
                additional: ["img/cd1.png", "img/cd2.png", "img/cd3.png"]
            },
            "Черный": {
                main: "img/zhil.png",
                additional: ["img/zhil2.png", "img/zhil3.png", "img/zhil4.png"]
            },
            "Хаки": {
                main: "img/lll.png",
                additional: ["img/lll1.png", "img/lll2.png", "img/lll3.png"]
            },
        },
        age: "3-7",
        gender: "мальчик",
        stock: 7,
        colors: ["Желтый", "Черный", "Хаки"],
        sizes: ["98", "104", "110"],
        description: "Стеганая утепленная жилетка"
    },
    {
        id: 15,
        name: "Бомбер молодежный",
        category: "одежда",
        price: 2999,
        image: "img/de.png",
        hoverImage: "img/de1.png",
        colorImages: {
            "Хаки": {
                main: "img/de.png",
                additional: ["img/de1.png", "img/de2.png", "img/de3.png"]
            },
            "Синий": {
                main: "img/bomb.png",
                additional: ["img/bomb1.png", "img/bomb2.png"]
            },
            "Серый": {
                main: "img/bomb3.png",
                additional: ["img/bomb4.png", "img/bomb5.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 6,
        colors: ["Хаки","Синий","Серый"],
        sizes: ["128", "134", "140", "146"],
        description: "Стильный бомбер для подростков"
    },

    // ========== ОДЕЖДА ДЛЯ ДЕВОЧЕК (15 шт) ==========
    {
        id: 16,
        name: "Платье розовое с бантом",
        category: "одежда",
        price: 2499,
        image: "img/d1.png",
        hoverImage: "img/d2.png",
        colorImages: {
            "Розовый": {
                main: "img/d1.png",
                additional: [
                    "img/d3.png",
                    "img/d4.png"
                ]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 8,
        colors: ["Розовый"],
        sizes: ["104", "110", "116"],
        description: "Нарядное платье с атласным бантом"
    },
    {
        id: 17,
        name: "Юбка пышная фатиновая",
        category: "одежда",
        price: 1799,
        image: "img/e1.png",
        hoverImage: "img/e2.png",
        colorImages: {
            "Синий": {
                main: "img/e1.png",
                additional: [
                    "img/e2.png",
                    "img/e3.png"
                ]
            },
        },
        age: "3-7",
        gender: "девочка",
        stock: 12,
        colors: ["Синий"],
        sizes: ["104", "110", "116", "122"],
        description: "Пышная юбка-пачка для маленькой принцессы"
    },
    {
        id: 18,
        name: "Блузка кружевная белая",
        category: "одежда",
        price: 1699,
        image: "img/gg1.png",
        hoverImage: "img/gg2.png",
        age: "7-14",
        gender: "девочка",
        stock: 9,
        colors: ["Белый"],
        sizes: ["122", "128", "134", "140"],
        description: "Нежная кружевная блузка для особых случаев",
        additional: ["img/gg3.png"]
    },
        {
        id: 19,
        name: "Сарафан джинсовый",
        category: "одежда",
        price: 2099,
        image: "img/g1.png",
        hoverImage: "img/g2.png",
        colorImages: {
            "Синий": {
                main: "img/g1.png",
                additional: ["img/l3.png","img/l4.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 11,
        colors: ["Синий"],
        sizes: ["98", "104", "110", "116"],
        description: "Повседневный джинсовый сарафан"
    },
    {
        id: 20,
        name: "Леггинсы детские",
        category: "одежда",
        price: 899,
        image: "img/h1.png",
        hoverImage: "img/h2.png",
        colorImages: {
            "Фиолетовый": {
                main: "img/h1.png",
                additional: ["img/h3.png", "img/h4.png"]
            },
            "Темно-синий": {
                main: "img/h1(2).png",
                additional: ["img/h2(2).png", "img/h3(2).png", "img/h4(2).png"]
            }
        },
        age: "0-3",
        gender: "девочка",
        stock: 22,
        colors: ["Фиолетовый", "Темно-синий"],
        sizes: ["80", "86", "92", "98"],
        description: "Мягкие леггинсы из эластичного хлопка"
    },
    {
        id: 21,
        name: "Толстовка с ушками",
        category: "одежда",
        price: 2299,
        image: "img/i1.png",
        hoverImage: "img/i2.png",
        colorImages: {
            "Серый": {
                main: "img/i1.png",
                additional: ["img/i3.png", "img/i4.png"]
            },
            "Черный": {
                main: "img/i5.png",
                additional: ["img/i6.png", "img/i7.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 7,
        colors: ["Серый", "Черный"],
        sizes: ["98", "104", "110"],
        description: "Мягкая толстовка с капюшоном и ушками"
    },
    {
        id: 22,
        name: "Кардиган вязаный",
        category: "одежда",
        price: 2799,
        image: "img/kar1.png",
        hoverImage: "img/kar2.png",
        colorImages: {
            "Бежевый": {
                main: "img/kar1.png",
                additional: ["img/kar3.png"]
            },
            "Красный": {
                main: "img/kar4.png",
                additional: ["img/kar5.png", "img/kar6.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 5,
        colors: ["Бежевый", "Красный"],
        sizes: ["122", "128", "134", "140"],
        description: "Уютный вязаный кардиган"
    },
    {
        id: 23,
        name: "Платье-футляр",
        category: "одежда",
        price: 1999,
        image: "img/hh1.png",
        hoverImage: "img/hh2.png",
        colorImages: {
            "Бежевый": {
                main: "img/hh1.png",
                additional: ["img/hh3.png", "imghh4.png"]
            },
        },
        age: "7-14",
        gender: "девочка",
        stock: 8,
        colors: ["Бежевый"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Классическое платье-футляр для школы"
    },
    {
        id: 24,
        name: "Комбинезон джинсовый",
        category: "одежда",
        price: 2899,
        image: "img/l1.png",
        hoverImage: "img/l2.png",
        colorImages: {
            "Синий": {
                main: "img/l1.png",
                additional: ["img/l3.png", "img/l4.png"]
            }
        },
        age: "0-3",
        gender: "девочка",
        stock: 6,
        colors: ["Синий"],
        sizes: ["74", "80", "86", "92"],
        description: "Модный джинсовый комбинезон на лямках"
    },
    {
        id: 25,
        name: "Водолазка тонкая",
        category: "одежда",
        price: 999,
        image: "img/j1(2).png",
        hoverImage: "img/j2(2).png",
        colorImages: {
            "Черный": {
                main: "img/j1(2).png",
                additional: ["img/j3(2).png", "img/j4(2).png"]
            },
            "Розовый": {
                main: "img/j1.png",
                additional: ["img/j2.png", "img/j3.png", "img/j4.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 18,
        colors: ["Черный", "Розовый"],
        sizes: ["98", "104", "110", "116"],
        description: "Тонкая водолазка из мягкого трикотажа"
    },
    {
        id: 26,
        name: "Пальто демисезонное",
        category: "одежда",
        price: 4899,
        image: "img/jj1.png",
        hoverImage: "img/jj2.png",
        colorImages: {
            "Бежевый": {
                main: "img/jj1.png",
                additional: ["img/jj3.png", "img/jj4.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 4,
        colors: ["Бежевый"],
        sizes: ["128", "134", "140"],
        description: "Элегантное пальто для прохладной погоды"
    },
    {
        id: 27,
        name: "Спортивный костюм",
        category: "одежда",
        price: 2999,
        image: "img/o1.png",
        hoverImage: "img/o2.png",
        colorImages: {
            "Бежевый": {
                main: "img/o1.png",
                additional: ["img/o2.png", "img/o3.png", "img/o4.png"]
            },
            "Серый": {
                main: "img/o1(2).png",
                additional: ["img/o2(2).png", "img/o3(2).png", "img/o4(2).png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 9,
        colors: ["Бежевый", "Серый"],
        sizes: ["98", "104", "110", "116"],
        description: "Яркий спортивный костюм из футера"
    },
    {
        id: 28,
        name: "Жилетка меховая",
        category: "одежда",
        price: 2199,
        image: "img/p1.png",
        hoverImage: "img/p2.png",
        colorImages: {
            "Бежевый": {
                main: "img/p1.png",
                additional: ["img/p3.png", "img/p4.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 5,
        colors: ["Бежевый"],
        sizes: ["122", "128", "134"],
        description: "Уютная жилетка с искусственным мехом"
    },
    {
        id: 29,
        name: "Брюки широкие",
        category: "одежда",
        price: 1899,
        image: "img/q1.png",
        hoverImage: "img/q2.png",
        colorImages: {
            "Синий": {
                main: "img/q1.png",
                additional: ["img/q3.png", "img/q4.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 7,
        colors: ["Синий"],
        sizes: ["122", "128", "134", "140"],
        description: "Модные широкие брюки"
    },
    {
        id: 30,
        name: "Топ летний",
        category: "одежда",
        price: 699,
        image: "img/f1.png",
        hoverImage: "img/f2.png",
        colorImages: {
            "Белый": {
                main: "img/f1.png",
                additional: ["img/f3.png", "img/f4.png"]
            },
            "Синий": {
                main: "img/f1(2).png",
                additional: ["img/f2(2).png", "img/f3(2).png", "img/f3(4).png"]
            },
        },
        age: "3-7",
        gender: "девочка",
        stock: 20,
        colors: ["Белый","Синий"],
        sizes: ["98", "104", "110"],
        description: "Легкий топ на тонких бретелях"
    },

    // ========== ОБУВЬ (15 шт) ==========
    {
        id: 31,
        name: "Кроссовки детские",
        category: "обувь",
        price: 3299,
        image: "img/8.png",
        hoverImage: "img/9.png",
        colorImages: {
            "Синий": {
                main: "img/8.png",
                additional: ["img/9.png", "img/10.png"]
            },
            "Красный": {
                main: "img/11.png",
                additional: ["img/12.png", "img/13.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 12,
        colors: ["Синий", "Красный"],
        sizes: ["28", "29", "30", "31", "32"],
        description: "Удобные кроссовки для активного отдыха"
    },
    {
        id: 32,
        name: "Сандали летние",
        category: "обувь",
        price: 2199,
        image: "img/dal1.png",
        hoverImage: "img/dal2.png",
        colorImages: {
            "Фиолетовый": {
                main: "img/dal1.png",
                additional: ["img/dal3.png"]
            },
            "Белый": {
                main: "img/sal4.png",
                additional: ["img/sal5.png", "img/sal6.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 10,
        colors: ["Фиолетовый", "Белый"],
        sizes: ["26", "27", "28", "29", "30"],
        description: "Легкие сандали с регулируемыми ремешками"
    },
    {
        id: 33,
        name: "Ботинки зимние",
        category: "обувь",
        price: 4599,
        image: "img/nn1.png",
        hoverImage: "img/nn2.png",
        colorImages: {
            "Коричневый": {
                main: "img/nn1.png",
                additional: ["img/nn3.png", "img/nn4.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 6,
        colors: ["Коричневый"],
        sizes: ["26", "27", "28", "29", "30", "31"],
        description: "Теплые зимние ботинки с натуральным мехом"
    },
    {
        id: 34,
        name: "Футболка А-силуэта желтая",
        category: "обувь",
        price: 2499,
        image: "img/keds1.png",
        hoverImage: "img/keds2.png",
        age: "7-14",
        gender: "малыши",
        stock: 15,
        colors: ["Желтый"],
        sizes: ["30", "31", "32", "33", "34", "35"],
        description: "Эта футболка А-силуэта станет яркой акцентной деталью любого летнего образа малышки."
    },
    {
        id: 35,
        name: "Туфли нарядные",
        category: "обувь",
        price: 2899,
        image: "img/u1.png",
        hoverImage: "img/u2.png",
        colorImages: {
            "Розовый": {
                main: "img/u1.png",
                additional: ["img/u3.png", "img/u4.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 5,
        colors: ["Розовый"],
        sizes: ["26", "27", "28", "29"],
        description: "Нарядные туфли для праздников"
    },
    {
        id: 36,
        name: "Сапоги резиновые",
        category: "обувь",
        price: 1799,
        image: "img/pp1.png",
        hoverImage: "img/pp2.png",
        colorImages: {
            "Желтый": {
                main: "img/pp1.png",
                additional: ["img/pp3.png", "img/pp4.png"]
            },
        },
        age: "0-3",
        gender: "малыши",
        stock: 18,
        colors: ["Желтый"],
        sizes: ["20", "21", "22", "23", "24"],
        description: "Яркие резиновые сапоги для луж"
    },
    {
        id: 37,
        name: "Тапочки домашние",
        category: "обувь",
        price: 899,
        image: "img/qq1.png",
        hoverImage: "img/qq2.png",
        colorImages: {
            "Зеленый": {
                main: "img/qq1.png",
                additional: ["img/qq3.png", "img/qq4.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 20,
        colors: ["Зеленый"],
        sizes: ["24", "25", "26", "27", "28"],
        description: "Мягкие домашние тапочки"
    },
    {
        id: 38,
        name: "Кроссовки для малышей",
        category: "обувь",
        price: 2799,
        image: "img/oo1.png",
        hoverImage: "img/oo2.png",
        colorImages: {
            "Белый": {
                main: "img/oo1.png",
                additional: ["img/oo3.png", "img/oo4.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 9,
        colors: ["Белый"],
        sizes: ["18", "19", "20", "21", "22"],
        description: "Первые кроссовки для малыша"
    },
    {
        id: 39,
        name: "Ботинки осенние",
        category: "обувь",
        price: 3599,
        image: "img/ef.png",
        hoverImage: "img/ef1.png",
        colorImages: {
            "Черный": {
                main: "img/ef.png",
                additional: ["img/ef2.png", "img/ef3.png"]
            },
            "Коричневый": {
                main: "img/bot.png",
                additional: ["img/bot1.png", "img/bot3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 7,
        colors: ["Черный", "Коричневый"],
        sizes: ["30", "31", "32", "33", "34"],
        description: "Удобные осенние ботинки"
    },
    {
        id: 40,
        name: "Туфли школьные",
        category: "обувь",
        price: 2999,
        image: "img/t1.png",
        hoverImage: "img/t2.png",
        colorImages: {
            "Черный": {
                main: "img/t1.png",
                additional: ["img/t3.png", "img/t4.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 8,
        colors: ["Черный"],
        sizes: ["30", "31", "32", "33", "34", "35"],
        description: "Классические школьные туфли"
    },
    {
        id: 41,
        name: "Босоножки",
        category: "обувь",
        price: 2399,
        image: "img/v1.png",
        hoverImage: "img/v2.png",
        colorImages: {
            "Розовый": {
                main: "img/v1.png",
                additional: ["img/v3.png", "img/v4.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 11,
        colors: ["Розовый"],
        sizes: ["26", "27", "28", "29"],
        description: "Красивые босоножки на лето"
    },
    {
        id: 42,
        name: "Валенки",
        category: "обувь",
        price: 1999,
        image: "img/ss1.png",
        hoverImage: "img/ss2.png",
        colorImages: {
            "Серый": {
                main: "img/ss1.png",
                additional: ["img/ss3.png", "img/ss4.png"]
            },
        },
        age: "0-3",
        gender: "малыши",
        stock: 5,
        colors: ["Серый"],
        sizes: ["18", "19", "20", "21"],
        description: "Теплые валенки для зимы"
    },
    {
        id: 43,
        name: "Кроссовки повседневные",
        category: "обувь",
        price: 3099,
        image: "img/we1.png",
        hoverImage: "img/we2.png",
        age: "7-14",
        gender: "малыши",
        stock: 14,
        colors: ["Бежевый"],
        sizes: ["28", "29", "30", "31", "32", "33", "34"],
        description: "Удобные кроссовки для школы"
    },
    {
        id: 44,
        name: "Сандали для мальчиков",
        category: "обувь",
        price: 1999,
        image: "img/fg.png",
        hoverImage: "img/fg1.png",
        colorImages: {
            "Черный": {
                main: "img/fg.png",
                additional: ["img/fg2.png", "img/fg3.png"]
            },
            "Зеленый": {
                main: "img/san.png",
                additional: ["img/san1.png", "img/san2.png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 9,
        colors: ["Черный","Зеленый"],
        sizes: ["26", "27", "28", "29", "30"],
        description: "Удобные сандали с закрытым носом"
    },
    {
        id: 45,
        name: "Пиджак",
        category: "одежда",
        price: 599,
        image: "img/uu1.png",
        hoverImage: "img/uu2.png",
        colorImages: {
            "Черный": {
                main: "img/uu1.png",
                additional: ["img/uu2.png", "img/uu3.png"]
            },
            "Белый": {
                main: "img/uu1(2).png",
                additional: ["img/uu2(2).png", "img/uu3(2).png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 25,
        colors: ["Черный", "Белый"],
        sizes: ["24", "25", "26", "27", "28", "29", "30"],
        description: "Пиджак в полоску"
    },

    // ========== ИГРУШКИ (15 шт) ==========
    {
        id: 46,
        name: "Толстовка",
        category: "игрушки",
        price: 1299,
        image: "img/vv1.png",
        hoverImage: "img/vv2.png",
        colorImages: {
            "Коричневый": {
                main: "img/vv1.png",
                additional: ["img/vv3.png", "img/vv2.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 25,
        colors: ["Коричневый"],
        sizes: ["30см", "40см"],
        description: "Толстовка с объемным принтом"
    },
    {
        id: 47,
        name: "Блузка трикотажная без рукавов",
        category: "одежда",
        price: 3599,
        image: "img/blusa1.png",
        hoverImage: "img/blusa2.png",
        colorImages: {
            "Розовый": {
                main: "img/blusa1.png",
                additional: ["img/blusa2.png", "img/blusa3.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 12,
        colors: ["Розовый"],
        sizes: ["56", "62", "68", "74","80"],
        description: "Блузка трикотажная без рукавов"
    },
    {
        id: 48,
        name: "Шорты",
        category: "одежда",
        price: 1899,
        image: "img/1.png",
        hoverImage: "img/2.png",
        colorImages: {
            "Серый": {
                main: "img/1.png",
                additional: ["img/2.png", "img/3.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 10,
        colors: ["Серый"],
        sizes: ["104", "110", "116"],
        description: "Легкие и удобные шорты"
    },
    {
        id: 49,
        name: "Лонгслив",
        category: "одежда",
        price: 2499,
        image: "img/long.png",
        hoverImage: "img/long2.png",
        colorImages: {
            "Оранжевый": {
                main: "img/long.png",
                additional: ["img/long3.png"]
            },
            "Бежевый": {
                main: "img/long5.png",
                additional: ["img/long6.png", "img/long7.png"]
            },
        },
        age: "7-14",
        gender: "мальчик",
        stock: 8,
        colors: ["Оранжевый", "Бежевый"],
        sizes: ["128", "134", "140", "146"],
        description: "Лонгслив"
    },
    {
        id: 50,
        name: "Лонгслив  с объемным декором",
        category: "одежда",
        price: 799,
        image: "img/za.png",
        hoverImage: "img/za1.png",
        colorImages: {
            "Белый": {
                main: "img/za1.png",
                additional: ["img/za2.png", "img/za3.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 20,
        colors: ["Белый"],
        sizes: ["56", "62", "68", "74","80"],
        description: "Развивающие пазлы с животными"
    },
    {
        id: 51,
        name: "Футболка с принтом",
        category: "одежда",
        price: 899,
        image: "img/fut1.png",
        hoverImage: "img/fut.png",
        colorImages: {
            "Белый": {
                main: "img/fut1.png",
                additional: ["img/fut2.png"]
            },
            "Серый": {
                main: "img/fuf.png",
                additional: ["img/fuf1.png","img/fuf2.png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 18,
        colors: ["Белый","Серый"],
        sizes: ["128", "134", "140", "146"],
        description: "Футболка с принтом из хлопка"
    },
    {
        id: 52,
        name: "Джинсы ",
        category: "одежда",
        price: 1099,
        image: "img/dzz1.png",
        hoverImage: "img/dzz2.png",
        colorImages: {
            "Синий": {
                main: "img/dzz1.png",
                additional: ["img/dzz2.png","img/dzz3.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 15,
        colors: ["Синий"],
        sizes: ["56", "62", "68", "74","80"],
        description: "Джинсы "
    },
    {
        id: 53,
        name: "Джинсы",
        category: "одежда",
        price: 1299,
        image: "img/4.png",
        hoverImage: "img/5.png",
        colorImages: {
            "Синий": {
                main: "img/4.png",
                additional: ["img/5.png", "img/6.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 9,
        colors: ["Синий"],
        sizes: ["набор"],
        description: "Джинсы синие с потертостями"
    },
    {
        id: 54,
        name: "Поло",
        category: "одежда",
        price: 2999,
        image: "img/polo1.png",
        hoverImage: "img/polo2.png",
        colorImages: {
            "Зеленый": {
                main: "img/polo1.png",
                additional: ["img/polo3.png"]
            },
            "Бежевый": {
                main: "img/pol.png",
                additional: ["img/pol1.png","img/pol2.png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 5,
        colors: ["Зеленый","Бежевый"],
        sizes: ["128", "134", "140", "146"],
        description: "Детская железная дорога с поездом"
    },
    {
        id: 55,
        name: "Кубики с буквами",
        category: "игрушки",
        price: 699,
        image: "img/zz1.png",
        hoverImage: "img/zz2.png",
        colorImages: {
            "Разноцветный": {
                main: "img/zz1.png",
                additional: ["img/zz2.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 22,
        colors: ["Разноцветный"],
        sizes: ["12 шт"],
        description: "Развивающие кубики с буквами и цифрами"
    },
    {
        id: 56,
        name: "Кроссовки детские Geox Nashik",
        category: "обувь",
        price: 3299,
        image: "img/444.png",
        hoverImage: "img/445.png",
        colorImages: {
            "Белый": {
                main: "img/444.png",
                additional: ["img/445.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 4,
        colors: ["Белый"],
        sizes: ["24", "25", "26", "27", "28", "29", "30"],
        description: "Деревянная лошадка-качалка"
    },
    {
        id: 57,
        name: "Брюки с эффектом стирки",
        category: "игрушки",
        price: 1899,
        image: "img/bruk.png",
        hoverImage: "img/bruk2.png",
        colorImages: {
            "Синий": {
                main: "img/bruk.png",
                additional: ["img/bruk2.png", "img/bruk3.png"]
            },
            "Красный": {
                main: "img/sh1.png",
                additional: ["img/sh2.png", "img/sh3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 7,
        colors: ["Синий","Красный"],
        sizes: ["128", "134", "140", "146"],
        description: "Брюки-джоггеры из изготовлены из хлопкового футера с петлями на изнанке (без начеса)"
    },
    {
        id: 58,
        name: "Набор для творчества",
        category: "игрушки",
        price: 899,
        image: "img/bbb1.png",
        hoverImage: "img/bbb2.png",
        colorImages: {
            "Разноцветный": {
                main: "img/bbb1.png",
                additional: ["img/bbb2.png", "img/bbb3.png", "img/bbb4.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 16,
        colors: ["Разноцветный"],
        sizes: ["набор"],
        description: "Набор для рисования и творчества"
    },
    {
        id: 59,
        name: "Плюшевый слон",
        category: "игрушки",
        price: 1399,
        image: "img/ccc1.png",
        hoverImage: "img/ccc2.png",
        colorImages: {
            "Серый": {
                main: "img/ccc1.png",
                additional: ["img/ccc2.png", "img/ccc3.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 11,
        colors: ["Серый"],
        sizes: ["35см"],
        description: "Мягкий слоненок"
    },
    {
        id: 60,
        name: "Пирамидка",
        category: "игрушки",
        price: 499,
        image: "img/ddd1.png",
        hoverImage: "img/ddd2.png",
        colorImages: {
            "Разноцветный": {
                main: "img/ddd1.png",
                additional: ["img/ddd2.png", "img/ddd3.png", "img/ddd4.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 24,
        colors: ["Разноцветный"],
        sizes: ["8 колец"],
        description: "Классическая развивающая пирамидка"
    },

    // ========== АКСЕССУАРЫ (15 шт) ==========
    {
        id: 61,
        name: "Шапка вязаная",
        category: "аксессуары",
        price: 799,
        image: "img/c1.png",
        hoverImage: "img/c2.png",
        colorImages: {
            "Серый": {
                main: "img/c1.png",
                additional: ["img/с3.png", "img/с4.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 15,
        colors: ["Серый"],
        sizes: ["48-50", "50-52"],
        description: "Теплая вязаная шапка с помпоном"
    },
    {
        id: 62,
        name: "Худи на молнии",
        category: "одежда",
        price: 2899,
        image: "img/tol1.png",
        hoverImage: "img/tol2.png",
        colorImages: {
            "Бежевый": {
                main: "img/tol1.png",
                additional: ["img/tol3.png"]
            },
            "Красный": {
                main: "img/tol4.png",
                additional: ["img/tol5.png", "img/tol6.png"]
            },
            "Серый": {
                main: "img/tol7.png",
                additional: ["img/tol8.png", "img/tol9.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 7,
        colors: ["Синий", "Красный","Серый"],
        sizes: ["128", "134", "140", "146"],
        description: "Стильный рюкзак с ортопедической спинкой"
    },
    {
        id: 63,
        name: "Шарф детский",
        category: "аксессуары",
        price: 599,
        image: "img/eee1.png",
        hoverImage: "img/eee2.png",
        colorImages: {
            "Серый": {
                main: "img/eee1.png",
                additional: ["img/eee2.png", "img/eee3.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 18,
        colors: ["Серый"],
        sizes: ["120см"],
        description: "Мягкий шарф"
    },
    {
        id: 64,
        name: "Перчатки детские",
        category: "аксессуары",
        price: 499,
        image: "img/fff1.png",
        hoverImage: "img/fff2.png",
        colorImages: {
            "Серый": {
                main: "img/fff1.png",
                additional: ["img/fff2.png", "img/fff3.png"]
            },
            "Желтый": {
                main: "img/fff1(2).png",
                additional: ["img/fff2(2).png", "img/fff3(2).png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 20,
        colors: ["Серый", "Желтый"],
        sizes: ["S", "M"],
        description: "Теплые варежки"
    },
    {
        id: 65,
        name: "Зонт детский",
        category: "аксессуары",
        price: 899,
        image: "img/z1(1).png",
        hoverImage: "img/z2(2).png",
        age: "3-7",
        gender: "девочка",
        stock: 9,
        colors: ["Розовый"],
        sizes: ["детский"],
        description: "Яркий зонт с принтом"
    },
    {
        id: 66,
        name: "Сумка детская",
        category: "аксессуары",
        price: 1299,
        image: "img/sum1.png",
        hoverImage: "img/sum2.png",
        colorImages: {
            "Розовый": {
                main: "img/sum1.png",
                additional: ["img/sum3.png"]
            },
            "Фиолетовый": {
                main: "img/sum4.png",
                additional: ["img/sum5.png", "img/sum6.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 6,
        colors: ["Розовый", "Фиолетовый"],
        sizes: ["средняя"],
        description: "Модная детская сумочка"
    },
    {
        id: 67,
        name: "Кепка бейсболка",
        category: "аксессуары",
        price: 699,
        image: "img/mn.png",
        hoverImage: "img/mn1.png",
        colorImages: {
            "Белый": {
                main: "img/mn.png",
                additional: ["img/mn2.png", "img/mn3.png"]
            },
            "Черный": {
                main: "img/no.png",
                additional: ["img/no1.png", "img/no2.png", "img/no3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 12,
        colors: ["Белый", "Черный"],
        sizes: ["S", "M"],
        description: "Бейсболка с регулируемым размером"
    },
    {
        id: 68,
        name: "Бант для волос",
        category: "аксессуары",
        price: 299,
        image: "img/bb1.png",
        hoverImage: "img/bb2.png",
        colorImages: {
            "Розовый": {
                main: "img/bb1.png",
                additional: ["img/bb3.png", "img/bb4.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 30,
        colors: ["Розовый", "Белый"],
        sizes: ["универсальный"],
        description: "Красивый бант на резинке"
    },
    {
        id: 69,
        name: "Ремень детский",
        category: "аксессуары",
        price: 499,
        image: "img/op.png",
        hoverImage: "img/op1.png",
        colorImages: {
            "Черный": {
                main: "img/op.png",
                additional: ["img/op2.png", "img/op3.png"]
            },
            "Серый": {
                main: "img/rem1.png",
                additional: ["img/rem2.png", "img/rem3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 14,
        colors: ["Черный", "Серый"],
        sizes: ["60-70см", "70-80см"],
        description: "Кожаный ремень"
    },
    {
        id: 70,
        name: "Носки детские",
        category: "аксессуары",
        price: 199,
        image: "img/ggg1.png",
        hoverImage: "img/ggg2.png",
        colorImages: {
            "Черный": {
                main: "img/ggg1.png",
                additional: ["img/ggg2.png"]
            },
            "Бежевый": {
                main: "img/ggg1(2).png",
                additional: ["img/ggg2(2).png"]
            },
        },
        age: "0-3",
        gender: "малыши",
        stock: 50,
        colors: ["Черный", "Бежевый"],
        sizes: ["S", "M"],
        description: "Хлопковые носки (пара)"
    },
    {
        id: 71,
        name: "Ободок с цветком",
        category: "аксессуары",
        price: 399,
        image: "img/cc1.png",
        hoverImage: "img/cc2.png",
        colorImages: {
            "Розовый": {
                main: "img/cc1.png",
                additional: ["img/cc3.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 12,
        colors: ["Розовый"],
        sizes: ["универсальный"],
        description: "Красивый ободок для волос"
    },
    {
        id: 72,
        name: "Галстук детский",
        category: "аксессуары",
        price: 599,
        image: "img/pq.png",
        hoverImage: "img/pq1.png",
        colorImages: {
            "Черный": {
                main: "img/pq.png",
                additional: ["img/pq3.png"]
            },
            "Темно-синий": {
                main: "img/gal1.png",
                additional: ["img/gal2.png", "img/gal3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 5,
        colors: ["Черный", "Темно-синий"],
        sizes: ["детский"],
        description: "Галстук на резинке"
    },
    {
        id: 73,
        name: "Заколки для волос",
        category: "аксессуары",
        price: 299,
        image: "img/dd1.png",
        hoverImage: "img/dd2.png",
        colorImages: {
            "Разноцветный": {
                main: "img/dd1.png",
                additional: ["img/dd3.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 25,
        colors: ["Разноцветный"],
        sizes: ["набор 5шт"],
        description: "Набор ярких заколок"
    },
    {
        id: 74,
        name: "Подтяжки детские",
        category: "аксессуары",
        price: 799,
        image: "img/qr.png",
        hoverImage: "img/qr1.png",
        age: "7-14",
        gender: "мальчик",
        stock: 4,
        sizes: ["S", "M"],
        description: "Стильные подтяжки",
        additional: ["img/qr2.png"]
    },
    {
        id: 75,
        name: "Очки солнцезащитные",
        category: "аксессуары",
        price: 899,
        image: "img/hhh1.png",
        hoverImage: "img/hhh2.png",
        colorImages: {
            "Синий": {
                main: "img/hhh1.png",
                additional: ["img/hhh2.png", "img/hhh3.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 8,
        colors: ["Синий"],
        sizes: ["детские"],
        description: "Солнцезащитные очки"
    },

    // ========== ДОПОЛНИТЕЛЬНЫЕ ТОВАРЫ (одежда и аксессуары до 100) ==========
    {
        id: 76,
        name: "Брюки спортивные",
        category: "одежда",
        price: 1599,
        image: "img/111.png",
        hoverImage: "img/112.png",
        colorImages: {
            "Зеленый": {
                main: "img/111.png",
                additional: ["img/112.png", "img/113.png"]
            },
            "Белый": {
                main: "img/114.png",
                additional: ["img/115.png", "img/116.png"]
            },
            "Розовый": {
                main: "img/117.png",
                additional: ["img/118.png", "img/119.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 14,
        colors: ["Зеленый", "Белый", "Розовый"],
        sizes: ["122", "128", "134", "140"],
        description: "Спортивные брюки с утяжкой"
    },
    {
        id: 77,
        name: "Лонгслив полосатый",
        category: "одежда",
        price: 1199,
        image: "img/jjj2.png",
        hoverImage: "img/jjj3.png",
        colorImages: {
            "Белый": {
                main: "img/jjj2.png",
                additional: ["img/jjj3.png", "img/jjj4.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 16,
        colors: ["Белый"],
        sizes: ["98", "104", "110", "116"],
        description: "Модный лонгслив в полоску"
    },
    {
        id: 78,
        name: "Комбинезон демисезонный",
        category: "одежда",
        price: 3899,
        image: "img/333.png",
        hoverImage: "img/334.png",
        colorImages: {
            "Розовый": {
                main: "img/333.png",
                additional: ["img/334.png", "img/335.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 7,
        colors: ["Розовый"],
        sizes: ["68", "74", "80", "86"],
        description: "Теплый комбинезон на осень"
    },
    {
        id: 79,
        name: "Юбка-шорты",
        category: "одежда",
        price: 1499,
        image: "img/ee1.png",
        hoverImage: "img/ee2.png",
        colorImages: {
            "Синий": {
                main: "img/ee1.png",
                additional: ["img/ee3.png", "img/ee4.png", "img/ee4.png"]
            },
            "Белый": {
                main: "img/ee1(2).png",
                additional: ["img/ee2(2).png", "img/ee3(2).png", "img/ee4(2).png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 10,
        colors: ["Синий", "Белый"],
        sizes: ["98", "104", "110"],
        description: "Удобная юбка-шорты для игр"
    },
    {
        id: 80,
        name: "Жилет стеганый",
        category: "одежда",
        price: 2199,
        image: "img/222.png",
        hoverImage: "img/223.png",
        colorImages: {
            "Бежевый": {
                main: "img/222.png",
                additional: ["img/223.png", "img/224.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 6,
        colors: ["Бежевый"],
        sizes: ["122", "128", "134", "140"],
        description: "Легкий стеганый жилет"
    },
    
    // Обувь дополнительная
    {
        id: 81,
        name: "Сапоги зимние",
        category: "обувь",
        price: 4899,
        image: "img/mmm1.png",
        hoverImage: "img/mmm2.png",
        colorImages: {
            "Синий": {
                main: "img/mmm1.png",
                additional: ["img/mmm3.png", "img/mmm4.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 5,
        colors: ["Синий"],
        sizes: ["26", "27", "28", "29", "30", "31"],
        description: "Теплые зимние сапоги"
    },
    {
        id: 82,
        name: "Рубашка с коротким рукавом",
        category: "обувь",
        price: 2399,
        image: "img/nnn1.png",
        hoverImage: "img/nnn2.png",
        colorImages: {
            "Белый": {
                main: "img/nnn1.png",
                additional: ["img/nnn3.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 9,
        colors: ["Белый"],
        sizes: ["30", "31", "32", "33", "34"],
        description: "Эта рубашка с удлиненной линией спинки и небольшими разрезами в боковых швах из мягкого хлопка "
    },
    {
        id: 83,
        name: "Дутики",
        category: "обувь",
        price: 3599,
        image: "img/ooo1.png",
        hoverImage: "img/ooo2.png",
        colorImages: {
            "Коричневый": {
                main: "img/ooo1.png",
                additional: ["img/ooo3.png", "img/ooo4.png"]
            }
        },
        age: "0-3",
        gender: "малыши",
        stock: 8,
        colors: ["Коричневый"],
        sizes: ["20", "21", "22", "23", "24"],
        description: "Зимние сапожки для малышей"
    },
    {
        id: 84,
        name: "Кроссовки повседневные",
        category: "обувь",
        price: 2899,
        image: "img/rr1.png",
        hoverImage: "img/rr2.png",
        colorImages: {
            "Зеленый": {
                main: "img/rr1.png",
                additional: ["img/rr3.png", "img/rr4.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 11,
        colors: ["Белый", "Черный"],
        sizes: ["28", "29", "30", "31", "32", "33", "34"],
        description: "Повседневные кроссовки"
    },
    {
        id: 85,
        name: "Сланцы пляжные",
        category: "обувь",
        price: 599,
        image: "img/qqq1.png",
        hoverImage: "img/qqq2.png",
        colorImages: {
            "Синий": {
                main: "img/qqq1.png",
                additional: ["img/qqq3.png", "img/qqq4.png"]
            }
        },
        age: "3-7",
        gender: "малыши",
        stock: 22,
        colors: ["Синий"],
        sizes: ["26", "27", "28", "29", "30"],
        description: "Легкие сланцы для пляжа"
    },
    {
        id: 86,
        name: "Платье трикотажное",
        category: "одежда",
        price: 2399,
        image: "img/k1.png",
        hoverImage: "img/k2.png",
        colorImages: {
            "Бежевый": {
                main: "img/k1.png",
                additional: ["img/k3.png", "img/k4.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 12,
        colors: ["Бежевый"],
        sizes: ["122", "128", "134", "140"],
        description: "Мягкое трикотажное платье для повседневной носки"
    },
    {
        id: 87,
        name: "Брюки утепленные",
        category: "одежда",
        price: 2799,
        image: "img/iii1.png",
        hoverImage: "img/iii2.png",
        colorImages: {
            "Черный": {
                main: "img/iii1.png",
                additional: ["img/iii3.png", "img/iii4.png"]
            },
            "Серый": {
                main: "img/iii1(2).png",
                additional: ["img/iii2(2).png", "img/iii3(2).png", "img/iii4(2).png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 8,
        colors: ["Черный", "Серый"],
        sizes: ["98", "104", "110", "116", "122"],
        description: "Утепленные брюки на флисе для холодной погоды"
    },
    {
        id: 88,
        name: "Толстовка на молнии",
        category: "одежда",
        price: 2599,
        image: "img/aq1.png",
        hoverImage: "img/aq2.png",
        colorImages: {
            "Розовый": {
                main: "img/aq1.png",
                additional: ["img/aq2.png", "img/aq3.png"]
            },
            "Серый": {
                main: "img/aq4.png",
                additional: ["img/aq5.png", "img/aq6.png"]
            },
            "Черный": {
                main: "img/aq7.png",
                additional: ["img/aq8.png", "img/aq9.png"]
            }
        },
        age: "7-14",
        gender: "малыши",
        stock: 15,
        colors: ["Розовый", "Серый", "Черный"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Удобная толстовка на молнии с капюшоном"
    },
    {
        id: 89,
        name: "Рубашка джинсовая",
        category: "одежда",
        price: 2199,
        image: "img/qw1.png",
        hoverImage: "img/qw2.png",
        colorImages: {
            "Синий": {
                main: "img/qw1.png",
                additional: ["img/qw2.png", "img/qw3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 10,
        colors: ["Синий"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Классическая джинсовая рубашка на каждый день"
    },
    {
        id: 90,
        name: "Блузка с длинным рукавом",
        category: "одежда",
        price: 1699,
        image: "img/re1.png",
        hoverImage: "img/re2.png",
        colorImages: {
            "Белый": {
                main: "img/re1.png",
                additional: ["img/re2.png", "img/re3.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 18,
        colors: ["Белый"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Элегантная блузка с длинным рукавом"
    },
    {
        id: 91,
        name: "Платье-свитер вязаный",
        category: "одежда",
        price: 2799,
        image: "img/pl1.png",
        hoverImage: "img/pl2.png",
        colorImages: {
            "Оранжевый": {
                main: "img/pl1.png",
                additional: ["img/pl2.png", "img/pl3.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 8,
        colors: ["Оранжевый"],
        sizes: ["122", "128", "134", "140"],
        description: "Уютное вязаное платье-свитер для прохладной погоды"
    },
    {
        id: 92,
        name: "Брюки чинос",
        category: "одежда",
        price: 2399,
        image: "img/ttw1.png",
        hoverImage: "img/ttw2.png",
        colorImages: {
            "Хаки": {
                main: "img/ttw1.png",
                additional: ["img/ttw2.png", "img/ttw3.png"]
            },
        },
        age: "7-14",
        gender: "мальчик",
        stock: 12,
        colors: ["Хаки"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Классические брюки чинос из мягкого хлопка"
    },
    {
        id: 93,
        name: "Джемпер",
        category: "одежда",
        price: 2199,
        image: "img/h1.png",
        hoverImage: "img/hj2.png",
        colorImages: {
            "Розовый": {
                main: "img/hj1.png",
                additional: ["img/hj2.png", "img/hj3.png"]
            },
            "Красный": {
                main: "img/hj4.png",
                additional: ["img/hj5.png", "img/hj6.png"]
            }
        },
        age: "3-7",
        gender: "девочка",
        stock: 6,
        colors: ["Розовый", "Красный"],
        sizes: ["98", "104", "110", "116"],
        description: "Мягкое и уютное пончо для прохладных дней"
    },
    {
        id: 94,
        name: "Жакет трикотажный",
        category: "одежда",
        price: 2599,
        image: "img/er1.png",
        hoverImage: "img/er2.png",
        colorImages: {
            "Черный": {
                main: "img/er1.png",
                additional: ["img/er2.png", "img/er3.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 7,
        colors: ["Черный"],
        sizes: ["122", "128", "134", "140"],
        description: "Элегантный трикотажный жакет на пуговицах"
    },
    {
        id: 95,
        name: "Свитшот с принтом",
        category: "одежда",
        price: 1899,
        image: "img/sa1.png",
        hoverImage: "img/sa2.png",
        colorImages: {
            "Хаки": {
                main: "img/sa1.png",
                additional: ["img/sa2.png", "img/sa3.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 15,
        colors: ["Хаки"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Мягкий свитшот с веселым принтом"
    },
    {
        id: 96,
        name: "Жилетка джинсовая",
        category: "одежда",
        price: 1899,
        image: "img/ui1.png",
        hoverImage: "img/ui2.png",
        colorImages: {
            "Синий": {
                main: "img/ui1.png",
                additional: ["img/ui2.png", "img/ui3.png"]
            }
        },
        age: "3-7",
        gender: "мальчик",
        stock: 9,
        colors: ["Синий"],
        sizes: ["98", "104", "110", "116", "122"],
        description: "Модная джинсовая жилетка без рукавов"
    },
    {
        id: 97,
        name: "Кардиган крупной вязки",
        category: "одежда",
        price: 2999,
        image: "img/ka1.png",
        hoverImage: "img/ka2.png",
        colorImages: {
            "Серый": {
                main: "img/ka1.png",
                additional: ["img/ka2.png", "img/ka3.png"]
            }
        },
        age: "7-14",
        gender: "девочка",
        stock: 6,
        colors: ["Серый"],
        sizes: ["122", "128", "134", "140"],
        description: "Уютный кардиган крупной вязки"
    },
    {
        id: 98,
        name: "Брюки спортивные",
        category: "одежда",
        price: 1899,
        image: "img/ps1.png",
        hoverImage: "img/ps2.png",
        colorImages: {
            "Зеленый": {
                main: "img/ps1.png",
                additional: ["img/ps2.png", "img/ps3.png"]
            },
            "Синий": {
                main: "img/ps4.png",
                additional: ["img/ps5.png", "img/ps6.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 20,
        colors: ["Зеленый", "Синий"],
        sizes: ["122", "128", "134", "140", "146", "152"],
        description: "Удобные спортивные брюки для занятий"
    },
    {
        id: 99,
        name: "Водолазка с горлом",
        category: "одежда",
        price: 1399,
        image: "img/vd1.png",
        hoverImage: "img/vd2.png",
        colorImages: {
            "Бежевый": {
                main: "img/vd1.png",
                additional: ["img/vd2.png", "img/vd3.png"]
            },
            "Черный": {
                main: "img/vd4.png",
                additional: ["img/vd5.png", "img/vd6.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 25,
        colors: ["Бежевый", "Черный"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Теплая водолазка с высоким горлом"
    },
    {
        id: 100,
        name: "Комплект школьный",
        category: "одежда",
        price: 3999,
        image: "img/sc1.png",
        hoverImage: "img/sc2.png",
        colorImages: {
            "Синий": {
                main: "img/sc1.png",
                additional: ["img/sc3.png", "img/sc4.png"]
            },
            "Черный": {
                main: "img/sc5.png",
                additional: ["img/sc6.png", "img/sc7.png"]
            }
        },
        age: "7-14",
        gender: "мальчик",
        stock: 5,
        colors: ["Синий", "Черный"],
        sizes: ["122", "128", "134", "140", "146"],
        description: "Школьный комплект: пиджак + брюки"
    }
];

// Корзина - хранит ID товара, цвет, размер, количество
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Избранное - хранит ID товара, цвет, размер
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Пользователь
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Заказы
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// Генерация уникальных рейтингов для всех товаров (если их нет)
products.forEach(product => {
    if (!product.rating) {
        // Генерируем рейтинг от 3.5 до 5.0 с шагом 0.1
        product.rating = (Math.random() * 1.5 + 3.5).toFixed(1);
        // Генерируем количество отзывов от 5 до 200
        product.reviewCount = Math.floor(Math.random() * 195) + 5;
    }
});