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
        15: {
        title: "(Подкрепление тезиса)",
        description: "Чем подкрепить тезис? Аргументом! Тезис влияет на аргумент",
        cost: new Decimal(50),
        effect() {
            return new Decimal(player.points).log(4).pow(0.65)
        },
        effectDisplay() {
            return "x" + format(upgradeEffect("l", 15)) 
        },
        unlocked() {
            return hasUpgrade("g", 22)
        },
        },
        21: {
        title: "Какие?",
        description: "Какие ЛОГИЧЕСКИЕ ошибки бывают в спорах? 1.1x к аргументу",
        cost: new Decimal(5),
        effect() {
            return new Decimal(1.1)
        },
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
        description: "Люди могут даже не осознавать того, что они совершили ошибку логики в аргументах, и это довольно частое явление! x1.75 к тезису но логичный тезис даёт 0.8x вместо 1.0x тезиса",
        cost: new Decimal(15),
        effect() {
           return new Decimal(1.75)
        },
        unlocked() {
            return hasUpgrade("l", 22)
        },
        },
        32: {
        title: "Специальность",
        description: "Или же (манипуляция). Это когда человек специально ошибается во время спора. И не особо в хороших целях... А эффект такой: 2.5x при убедительном тезисе",
        cost: new Decimal(30),
        unlocked() {
            return hasUpgrade("l", 22)
        },
        },

    },

    gainMult() { 
        mult = new Decimal(1)
        if (hasUpgrade("l", 21))
            mult = mult.times(upgradeEffect("l", 21))
        if (hasUpgrade("l", 15))
            mult = mult.times(upgradeEffect("l", 15))
        if (player.g.people.gte(100) && player.g.people.lte(10000))
            mult = mult.times(new Decimal(1).add(player.g.people.max(100).log(100).div(2)))
        if(player.g.Active)
            mult = mult.div(2)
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
        },
        1: {
        requirementDescription: "Вторая ошибка",
        effectDescription: "Вторая ошибка - поспешное обобщение. Когда обвиняют целых групп лиц из за малых незначительных вещей",
        done() {  
            return player.o.points.gte(2) 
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
        description: "Увеличивает лимит запутанностей (да, оно там есть) до 30 и увеличивает скорость убывания запутанности",
        cost: new Decimal(1),
        unlocked() {
            return hasUpgrade("n", 11)
        }
    },
    13: {
        title: "Больше аргументов",
        description: "Это будет стоить вам довольно дорого, но поможет вам! так же x1.25 к тезису",
        cost: new Decimal(2),
        effect() {
            return new Decimal(1.25)
        },
        unlocked() {
            return hasUpgrade("n", 12)
        },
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
            return player.n.joy == 0 || player.n.запутанность >= 2 ;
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
    let act = new Decimal(1)
    if (player.g.Active)
        act = act.add(0.5)
    if (hasUpgrade("n", 12))
        x = x.add(0.015)
    if (hasUpgrade("n", 12))
        y = y.add(20)
    if (player.n.joy == 1) {
        player.n.запутанность = player.n.запутанность.times(
            new Decimal(new Decimal(1.1).times(act)).pow(diff))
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
addLayer("g", {
    name: "Поспешное обобщение", 
    row: 1, 
    symbol: "g", 
    position: 1, 
    branches: ["l"],
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        people: new Decimal(1),
        generate: false,
        divide: false,
        Timer: 0,
        Active: false,
    }},

    color: "#c2c2c2",
    requires: new Decimal(25), 
    resource: "Поспешное обобщение", 
    baseResource: "Аргумент", 

    baseAmount() {return player.l.points}, 
    type() {
    return "normal"
    },
    exponent: 0.5,

    clickables: {
    13: {
    title: ">",
    onClick() {
        player.g.divide = false;
        player.g.generate = true;
    },
    canClick() {
            if (!player.g.Active) {
             return !player.g.generate
            }
        },
        unlocked() {
            return hasUpgrade("g", 11);
        },
    },
    12: {
    title: "STOP",
    onClick() {
        player.g.divide = false;
        player.g.generate = false;
        player.l.points = player.l.points.times(0.90)
        player.points = player.points.times(0.85)
    },
    canClick() {
            if (!player.g.Active) {
             return true
            }
        },
        unlocked() {
            return hasUpgrade("g", 12);
        },
    },
    11: {
    title: "<",
    onClick() {
        player.g.divide = true;
        player.g.generate = false;
    },
    canClick() {
            return player.g.generate 
        },
    unlocked() {
            return hasUpgrade("g", 11);
        },
    },
},
 milestones: {
        0: {
        requirementDescription: "1-100 людей",
        effectDescription() {
            return "Люди влияют на тезис: " + "x" + format(new Decimal(1).add(player.g.people.min(100).log(10).div(2)))
        },
        done() {  
            return player.g.people.gte(100) && hasUpgrade("g", 21)
        },
        unlocked() {
            return hasUpgrade("g", 21);
        },
        },
        1: {
        requirementDescription: "100-10000 людей",
        effectDescription() {
            return "Люди влияют на аргумент: " + "x" + format(new Decimal(1).add(player.g.people.log(100).div(2)))
        },
        done() {  
            return player.g.people.gte(100) && hasUpgrade("g", 21)
        },
        unlocked() {
            return hasUpgrade("g", 21);
        },
        },
        2: {
        requirementDescription: "1000-10000 людей",
        effectDescription() {
            return "Людей слишком много! " + "/" + format(new Decimal(1).add(player.g.people.log(100))) + " тезис"
        },
        done() {  
            return player.g.people.gte(100) && hasUpgrade("g", 21)
        },
        unlocked() {
            return hasUpgrade("g", 21);
        },
        },
    },
upgrades: {
        11: {
        title: "Поспешное обобщение",
        description: "Тем больше людей, чем круче! Делай больше аргументов и тезисов с БОЛЬШИМ количеством людей!!! Будет круто, обещаю)",
        cost: new Decimal(1),
        },
        12: {
        title: "(Контроль обобщения)",
        description: "Теперь люди ещё быстрее прибавлются, но теперь ты хотя бы можешь это прекратить, конечно же с жертвой",
        cost: new Decimal(2),
        unlocked() {
            return hasUpgrade("g", 11);
        },
        },
        21: {
        title: "Больше информаций",
        description: "Теперь можешь узнать, что дают люди",
        cost: new Decimal(25),

        currencyDisplayName: "Аргументов",
        currencyLayer: "l",
        currencyInternalName: "points",
        unlocked() {
            return hasUpgrade("g", 11);
        },
        },
        22: {
        title: "Новое улучшение!!!!",
        description: "Даёт ещё одно улучшение в (аргумент)",
        cost: new Decimal(50),

        currencyDisplayName: "Аргументов",
        currencyLayer: "l",
        currencyInternalName: "points",
        unlocked() {
            return hasUpgrade("g", 11);
        },
        },
},

    update(diff) {
        let x = new Decimal(0)
        if (hasUpgrade("g", 12))
            x = x.add(1)
        if (player.g.generate == true) {
            player.g.people = player.g.people.times(
        new Decimal(new Decimal(2).add(x)).pow(diff))
            }
        if (player.g.divide == true) {
            player.g.people = player.g.people.div(
        new Decimal(new Decimal(2).add(x)).pow(diff))
            }
        if (player.g.people.lt(1)) {
        player.g.divide = false;
        player.g.generate = false;
        }
        if (player.g.people.gte(10000) && !player.g.Active) {
        player.g.Active = true;
        player.g.Timer = 60;
        }
        if (player.g.Active) {
            player.g.Timer -= diff
            player.g.generate = false

            if (player.g.Timer <= 0) {
                player.g.people = new Decimal(1)
                player.g.Active = false
                player.g.generate = false;
                player.g.divide = false;
            }
        }

    },

    gainMult() { 
        mult = new Decimal(1)
        return mult
    },

    gainExp() { 
        return new Decimal(1)
    },


    tabFormat: [
    "main-display",
    "prestige-button",
    "milestones",
    ["display-text", function() {
    return player.g.Active
        ? "Осталось " + format(player.g.Timer) + "сек"
        : "";
    }],
    ["display-text", function() {
    return hasUpgrade("g", 11)
       ? "людей: " + format(player.g.people)
       : "";
    }],
    "clickables",
    "upgrades",
],

    layerShown(){return hasMilestone("o", 1)}
})
