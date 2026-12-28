addLayer("l", {
    name: "Аргументации", 
    row: 0, 
    symbol: "l", 
    position: 0, 
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},

    color: "#ffffff",
    requires: new Decimal(10), 
    resource: "Аргумент", 
    baseResource: "Тезис", 

    baseAmount() {return player.points}, 
    type() {
    return hasUpgrade("l", 12) ? "normal" : "none";
    },
    exponent: 0.5, 

    upgrades: {
        11: {
        title: "Тезис",
        description: "Всё начинается с тезиса",
        cost: new Decimal(10),
        effect() {
            return new Decimal(0.15)
        },

        currencyDisplayName: "Тезис",
        currencyInternalName: "points",
        },
        12: {
        title: "Аргумент",
        description: "Чтобы подтвердить тезис, нужен аргумент",
        cost: new Decimal(5),
        unlocked() {
            return hasUpgrade("l", 11)
        },

        currencyDisplayName: "Тезис",
        currencyInternalName: "points",
        },

        13: {
        title: "Контраргумент",
        description: "Чтобы опровергнуть тезис, так же нужен и контраргумент, x2 к тезису",
        cost: new Decimal(1),
        effect() {
           return new Decimal(2);
        },
        unlocked() {
            return hasUpgrade("l", 12)
        },
        },
        14: {
        title: "Кумулятивная аргументация",
        description: "Ещё одна аргументация. Кратко: аргумент влияет на тезис",
        cost: new Decimal(1),
        effect() {
            return new Decimal(player.l.points).add(1).pow(0.6)
        },
        effectDisplay() {
            return "x" + format(upgradeEffect("l", 14)) 
        },
        unlocked() {
            return hasUpgrade("l", 13)
        },
        },
        21: {
        title: "Какие?",
        description: "Какие? Как? Зачем? Почему? И многие вопросы вы узнаете в процессе продвижения! В этом случае открывает (ошибки аргументации)",
        cost: new Decimal(5),
        unlocked() {
            return hasUpgrade("l", 14)
        },
        onPurchase() {
         player.o.unlocked = true;
        },
        },
        22: {
        title: "Почему?",
        description: "Почему люди совершают ошибки в аргументации?",
        cost: new Decimal(10),
        unlocked() {
            return hasUpgrade("n", 13)
        },
        },
        31: {
        title: "Случайность",
        description: "Люди могут даже не осознавать того, что они совершили ошибку логики в аргументах, и это довольно частое явление! x1.5 к тезису но 0.8x при логичном тезисе",
        cost: new Decimal(15),
        effect() {
           return new Decimal(1.5)
        },
        unlocked() {
            return hasUpgrade("l", 22)
        },
        },
        32: {
        title: "Специальность",
        description: "Есть и те, кто намеренно это делает! И эти люди довольно плохи! А эффект такой: при убедительном тезисе 2.5x",
        cost: new Decimal(30),
        effect() {
           return new Decimal(1.5)
        },
        unlocked() {
            return hasUpgrade("l", 22)
        },
        },

    },

    gainMult() { 
        mult = new Decimal(1)
        return mult
    },

    gainExp() { 
        return new Decimal(1)
    },

    layerShown(){return true}
}),
addLayer("o", {
    name: "ошибки аргументации", 
    row: 999, 
    symbol: "!!!", 
    position: 0, 
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},

    color: "#242424",
    requires: new Decimal(10), 
    resource: "Ошибки аргументации", 
    baseResource: "Аргумент", 

    baseAmount() {return player.l.points}, 
    type() {
    return "static"
    },
    exponent: 1.1, 
    base: 10,
    canBuyMax: false,

    milestones: {
        0: {
        requirementDescription: "Одна ошибка",
        effectDescription: "добро пожаловать в ошибки аргументации! Каждый уровень здесь новая ошибка, которую нужно изучить чтобы провести (идеальный спор). Начнём с (подмены тезиса) ",
        done() {  
            return player.o.points.gte(1) 
        },
    }
    },


    gainMult() { 
        mult = new Decimal(1)
        return mult
    },

    gainExp() { 
        return new Decimal(1)
    },

    layerShown(){return player.o.unlocked}
})
addLayer("n", {
    name: "подмена тезиса", 
    row: 1, 
    symbol: "n", 
    position: 0, 
    branches: ["l"],
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        запутанность: new Decimal(1),
        joy: 0
    }},

    color: "#d6d6d6",
    requires: new Decimal(10), 
    resource: "Подмена тезиса", 
    baseResource: "Аргумент", 

    upgrades: {
        11: {
        title: "Подмена тезиса",
        description: "Теперь ты можешь подменить тезис с логичного на убедительного! Но лучше не злоупотреблять это. Иначе всё становится абсурдным и ЗАПУТАНЫМ! ",
        cost: new Decimal(1),
    },
    12: {
        title: "Иллюзия порядка",
        description: "Увеличивает лимит запутанностей (да, оно там есть) до 15 и увеличивает скорость убывания запутанности",
        cost: new Decimal(1),
        unlocked() {
            return hasUpgrade("n", 11)
        }
    },
    13: {
        title: "Больше аргументов",
        description: "Это будет стоить вам довольно дорого, но поможет вам!",
        cost: new Decimal(2),
        unlocked() {
            return hasUpgrade("n", 12)
        }
    }
},
    clickables: {
    11: {
        title: "Подменить тезис",
        display() {
            let x = new Decimal(0)
            let y = new Decimal(0)
            if (hasUpgrade("l", 31))
                x = x.add(0.2)
            if (hasUpgrade("l", 32))
                y = y.add(0.5)
            return player.n.joy == 0
                ? "Текущий тезис: логичность " + "x" + format(new Decimal(1).sub(x))
                : "Другой тезис: убедительность " + "x" + format(new Decimal(2).add(y))
        },
        canClick() {
            return player.n.joy == 0 || player.n.запутанность >= 8 ;
        },
        onClick() {
         player.n.joy = player.n.joy == 0 ? 1 : 0;
        },
        unlocked() {
            return hasUpgrade("n", 11);
        },
    },
},
update(diff) {
    let x = new Decimal(0)
    let y = new Decimal(0)
    if (hasUpgrade("n", 12))
        x = x.add(0.01)
    if (hasUpgrade("n", 12))
        y = y.add(5)
    if (player.n.joy == 1) {
        player.n.запутанность = player.n.запутанность.times(
            new Decimal(1.1).pow(diff))
    }
    if (player.n.запутанность.gte(new Decimal(10).add(y))) {
    layerDataReset("l");

    player.n.joy = 0;
    player.n.запутанность = new Decimal(1);
    player.points = new Decimal(10)
    }
    if (player.n.joy == 0 && player.n.запутанность.gt(1)) {
        player.n.запутанность = player.n.запутанность.times(
            new Decimal(0.985).sub(x).pow(diff))
    }
},


    baseAmount() {return player.l.points}, 
    type() {
    return "normal"
    },
    exponent: 0.5, 

    tabFormat: [
    "main-display",
    "prestige-button",
    "upgrades",
    ["display-text", function() {
        return "запутанность: " + format(player.n.запутанность);
    }],
    "clickables",
],

    gainMult() { 
        mult = new Decimal(1)
        return mult
    },

    gainExp() { 
        return new Decimal(1)
    },

    layerShown(){return (hasMilestone("o", 0))}
})
