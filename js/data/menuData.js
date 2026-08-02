const menuData = [
    {
        category: 'Desayunos',
        items: [
            {
                name: 'Royal Business',
                price: '$3.00',
                description_es: 'Tostada prensada de queso mozzarella, jamón y salsa amarilla. Incluye bebida a tu preferencia: Americano, aromática o jugo natural.',
                description_en: 'Pressed toast with mozzarella cheese, ham and yellow sauce. Includes your choice of drink: Americano, herbal tea or natural juice.',
                img: 'images/menu/royal-business.jpg',
                popular: true
            },
            {
                name: 'Smoothie Bowl (Porción Grande)',
                price: '$4.00',
                description_es: 'Base de 3 frutas congeladas con toppings de frutos secos.',
                description_en: 'Base of 3 frozen fruits with nut toppings.',
                img: '',
                popular: false
            },
            {
                name: 'Fit Breakfast',
                price: '$4.00',
                description_es: 'Dos empanadas de verde (rellenas de queso o pollo) + dos huevos fritos encima. Incluye bebida: Americano, capuccino o jugo natural.',
                description_en: 'Two green plantain empanadas (cheese or chicken) + two fried eggs on top. Includes drink: Americano, cappuccino or natural juice.',
                img: '',
                popular: true
            },
            {
                name: 'Goloso',
                price: '$3.00',
                description_es: '3 pancakes con syrup de caramelo, crema chantillí y frutillas.',
                description_en: '3 pancakes with caramel syrup, whipped cream and strawberries.',
                img: '',
                popular: false
            },
            {
                name: 'Goloso pero Fit',
                price: '$5.00',
                description_es: '3 banana pancakes (avena molida, avena en hojuela, huevo, bananas, leche, extracto de vainilla) más ensalada de frutas.',
                description_en: '3 banana pancakes (ground oats, rolled oats, egg, bananas, milk, vanilla extract) plus fruit salad.',
                img: '',
                popular: false
            },
            {
                name: 'Costeño',
                price: '$5.00',
                description_es: 'Tigrillo con queso manaba y huevo frito.',
                description_en: 'Tigrillo (green plantain mash) with Manabí cheese and fried egg.',
                img: '',
                popular: false
            },
            {
                name: 'Coffee & Cream',
                price: '$7.00',
                description_es: 'Opción 1: Tostada con aguacate, queso fresco, tocino, tomate y huevo frito con salsa de la casa. / Opción 2: Omelette relleno de salami, queso mozzarella, espinaca, tomate picado y salsa de la casa. Incluyen porción de ensalada de frutas (3 variedades), café a tu elección y jugo natural.',
                description_en: 'Option 1: Toast with avocado, fresh cheese, bacon, tomato and fried egg with house sauce. / Option 2: Omelette stuffed with salami, mozzarella, spinach, chopped tomato and house sauce. Both include a fruit salad portion (3 fruit varieties), coffee of your choice and natural juice.',
                img: '',
                popular: true
            },
            {
                name: 'Costa y Sierra',
                price: '$9.00',
                description_es: 'Tigrillo con queso manaba y huevo frito. Tostada de aguacate, queso fresco, tocino, tomate, huevo frito y salsa de la casa más el café de tu elección.',
                description_en: 'Tigrillo with Manabí cheese and fried egg. Avocado toast, fresh cheese, bacon, tomato, fried egg and house sauce plus coffee of your choice.',
                img: '',
                popular: false
            },
            {
                name: 'Ensalada de Frutas (Pequeña)',
                price: '$2.00',
                description_es: 'Porción de 3 frutas picadas.',
                description_en: 'Portion of 3 chopped fruits.',
                img: '',
                popular: false
            },
            {
                name: 'Ensalada de Frutas (Grande)',
                price: '$3.00',
                description_es: 'Porción de 3 frutas picadas.',
                description_en: 'Portion of 3 chopped fruits.',
                img: '',
                popular: false
            },
            {
                name: 'Parfait',
                price: '$4.00',
                description_es: 'Yogurt griego + 3 variedades de fruta picada, granola y frutos secos.',
                description_en: 'Greek yogurt + 3 types of chopped fruit, granola and nuts.',
                img: '',
                popular: false
            }
        ]
    },
    {
        category: 'Sandwiches',
        items: [
            {
                name: 'Toasted Chicken Teriyaki',
                price: '$6.00',
                description_es: 'Pan de orégano y parmesano de 20 cm, tostado con mantequilla, pechuga de pollo salteado con salsa teriyaki, lechuga, tomate, pepinillo y pimiento en vinagre balsámico.',
                description_en: '20 cm oregano and parmesan bread, toasted with butter, chicken breast sautéed with teriyaki sauce, lettuce, tomato, pickles and bell pepper in balsamic vinegar.',
                img: '',
                popular: true
            },
            {
                name: 'El Mechado',
                price: '$5.00',
                description_es: 'Pan francés, pollo mechado, salsa amarilla, cebolla caramelizada, lechuga y tomate.',
                description_en: 'French bread, shredded chicken, yellow sauce, caramelized onion, lettuce and tomato.',
                img: '',
                popular: true
            },
            {
                name: 'Italiani',
                price: '$3.00',
                description_es: 'Pan francés, salami, salsa amarilla, queso crema, queso mozzarella prensado.',
                description_en: 'French bread, salami, yellow sauce, cream cheese, pressed mozzarella.',
                img: '',
                popular: true
            },
            {
                name: 'Tradicional',
                price: '$3.00',
                description_es: 'Pan de molde, queso mozzarella, jamón y salsa amarilla.',
                description_en: 'Sliced bread, mozzarella cheese, ham and yellow sauce.',
                img: '',
                popular: false
            }
        ]
    },
    {
        category: 'Salados',
        items: [
            {
                name: 'Pizza Artesanal (Mediana)',
                price: '$9.00',
                description_es: '4 porciones. Masa delgada, horneada en leña. Sabores: Pepperoni, Chorizo Argentino, Palmito, Hongos. Embutidos artesanales.',
                description_en: '4 slices. Thin crust, wood-fired. Flavors: Pepperoni, Argentine Chorizo, Palmito, Mushrooms. Artisan sausages.',
                img: '',
                popular: true
            },
            {
                name: 'Pizza Artesanal (Grande)',
                price: '$18.00',
                description_es: '8 porciones. Masa delgada, horneada en leña. Sabores: Pepperoni, Chorizo Argentino, Palmito, Hongos. Embutidos artesanales.',
                description_en: '8 slices. Thin crust, wood-fired. Flavors: Pepperoni, Argentine Chorizo, Palmito, Mushrooms. Artisan sausages.',
                img: '',
                popular: false
            },
            {
                name: 'Empanadas Argentinas',
                price: '$1.50',
                description_es: 'De carne molida (res, arroz, arveja, zanahoria y mucho morocho).',
                description_en: 'Stuffed with ground beef, rice, peas, carrot and hominy.',
                img: '',
                popular: true
            },
            {
                name: 'Empanadas de Verde (Queso)',
                price: '$1.50 c/u',
                description_es: 'Empanada de verde rellena de queso.',
                description_en: 'Green plantain empanada filled with cheese.',
                img: '',
                popular: false
            },
            {
                name: 'Empanadas de Verde (Pollo)',
                price: '$1.50 c/u',
                description_es: 'Empanada de verde rellena de pollo.',
                description_en: 'Green plantain empanada filled with chicken.',
                img: '',
                popular: false
            },
            {
                name: 'Deditos de Queso Jumbo (Porción)',
                price: '$3.00',
                description_es: '4 unidades. Incluye salsa.',
                description_en: '4 units. Includes sauce.',
                img: '',
                popular: false
            },
            {
                name: 'Deditos de Queso Jumbo (Unidad)',
                price: '$1.00',
                description_es: '1 unidad. Incluye salsa.',
                description_en: '1 unit. Includes sauce.',
                img: '',
                popular: false
            },
            {
                name: 'Ensaladita',
                price: '$3.00',
                description_es: 'Lechuga crespa, tomate, cebolla, zanahoria rallada y vinagreta.',
                description_en: 'Leaf lettuce, tomato, onion, grated carrot and vinaigrette.',
                img: '',
                popular: false
            },
            {
                name: 'Cobb Salad',
                price: '$7.00',
                description_es: 'Lechuga crespa, tomate, pepinillo, cebolla, zanahoria, huevo duro, tocino, queso, pechuga de pollo, aguacate y vinagreta.',
                description_en: 'Leaf lettuce, tomato, pickles, onion, carrot, hard-boiled egg, bacon, cheese, chicken breast, avocado and vinaigrette.',
                img: '',
                popular: true
            },
            {
                name: 'Ceviche (Disponible todos los sábados)',
                price: '$5.00',
                description_es: 'Tradicional ceviche ecuatoriano de camarón, pescado o mixto.',
                description_en: 'Traditional Ecuadorian ceviche with shrimp, fish or mixed. (Available only on Saturdays).',
                img: '',
                popular: false
            }
        ]
    },
    {
        category: 'Dulces (Dolce Vita)',
        items: [
            {
                name: 'Cheesecake New York',
                price: '$4.00',
                description_es: 'Bañado en jarabe de frutilla, mora y hierba buena.',
                description_en: 'Drenched in strawberry, blackberry and mint syrup.',
                img: '',
                popular: true
            },
            {
                name: 'Brownie',
                price: '$2.00',
                description_es: 'Receta tradicional, decorada con azúcar glass, frutillas y chocolate chunk en su interior.',
                description_en: 'Traditional recipe, decorated with powdered sugar, strawberries and chocolate chunks inside.',
                img: '',
                popular: true
            },
            {
                name: 'Alfajores Argentinos',
                price: '$1.00',
                description_es: 'Cobertura de chocolate negro o blanco.',
                description_en: 'Covered in dark or white chocolate.',
                img: '',
                popular: false
            },
            {
                name: 'Galletas de Avena (Chocoavena)',
                price: '$1.00',
                description_es: 'Cacao amargo y chocolate chips.',
                description_en: 'Dark cocoa and chocolate chips.',
                img: '',
                popular: false
            },
            {
                name: 'Galletas de Avena (Vainilla)',
                price: '$1.00',
                description_es: 'Nueces y chocolate chips.',
                description_en: 'Walnuts and chocolate chips.',
                img: '',
                popular: false
            },
            {
                name: 'Chocobanana',
                price: '$2.00',
                description_es: 'La incondicional receta de la casa preparada con esencia de Tonka y marmoleada con jarabe de chocolate y chocolate chips.',
                description_en: 'Our signature house recipe made with Tonka essence, marbled with chocolate syrup and chocolate chips.',
                img: '',
                popular: true
            },
            {
                name: 'Pastel del Día',
                price: 'Variable',
                description_es: 'Pregunta por nuestro pastel del día, te puedes sorprender.',
                description_en: 'Ask about our cake of the day, you might be surprised.',
                img: '',
                popular: false
            }
        ]
    },
    {
        category: 'Cafetería (Coffee Drinks)',
        items: [
            {
                name: 'Cortadito',
                price: '$2.25',
                description_es: 'Americano corto + un toque de leche.',
                description_en: 'Short Americano + a touch of milk.',
                img: '',
                popular: true
            },
            {
                name: 'Capuccino tradicional',
                price: '$2.25',
                description_es: '5 oz.',
                description_en: '5 oz.',
                img: '',
                popular: false
            },
            {
                name: 'Capuccino doble',
                price: '$2.50',
                description_es: '9 oz (doppio).',
                description_en: '9 oz (doppio).',
                img: '',
                popular: false
            },
            {
                name: 'Latte',
                price: '$2.95',
                description_es: '9 oz (espresso + leche texturizada).',
                description_en: '9 oz (espresso + steamed milk).',
                img: '',
                popular: true
            },
            {
                name: 'Latte de sabores',
                price: '$3.50',
                description_es: '9 oz. Sabores: Chocolate (Mocaccino), Vainilla, Caramelo, Avellana, Amareto, Chai, Tonka.',
                description_en: '9 oz. Flavors: Chocolate (Mocaccino), Vanilla, Caramel, Hazelnut, Amaretto, Chai, Tonka.',
                img: '',
                popular: true
            },
            {
                name: 'Iced Coffee',
                price: '$2.75',
                description_es: 'Doppio (2 espressos) + hielo + agua fría.',
                description_en: 'Doppio (2 espressos) + ice + cold water.',
                img: '',
                popular: false
            },
            {
                name: 'Iced Latte',
                price: '$3.65',
                description_es: 'Doppio (2 espressos) + hielo + leche fría.',
                description_en: 'Doppio (2 espressos) + ice + cold milk.',
                img: '',
                popular: false
            },
            {
                name: 'Espresso',
                price: '$1.35',
                description_es: 'Extracción en agua.',
                description_en: 'Water extraction.',
                img: '',
                popular: false
            },
            {
                name: 'Doppio',
                price: '$1.50',
                description_es: 'Doble espresso.',
                description_en: 'Double espresso.',
                img: '',
                popular: false
            },
            {
                name: 'Americano',
                price: '$2.00',
                description_es: 'Extracción en agua.',
                description_en: 'Water extraction.',
                img: '',
                popular: false
            },
            {
                name: 'Infusión',
                price: '$2.75',
                description_es: 'Té o infusión caliente.',
                description_en: 'Hot tea or infusion.',
                img: '',
                popular: false
            },
            {
                name: 'Cold Brew',
                price: '$4.25',
                description_es: 'Café de extracción en frío.',
                description_en: 'Cold brew coffee.',
                img: '',
                popular: false
            },
            {
                name: 'Coffee Baileys',
                price: '$5.00',
                description_es: 'Coffee Cocktail con Baileys.',
                description_en: 'Coffee Cocktail with Baileys.',
                img: '',
                popular: false
            },
            {
                name: 'Coffee Brandy',
                price: '$5.00',
                description_es: 'Coffee Cocktail con Brandy.',
                description_en: 'Coffee Cocktail with Brandy.',
                img: '',
                popular: false
            }
        ]
    },
    {
        category: 'Otras Bebidas',
        items: [
            {
                name: 'Infusión de frutas deshidratadas',
                price: '$2.85',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Té al granel de infusión',
                price: '$2.85',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Cáscara de café',
                price: '$2.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Aromática',
                price: '$1.25',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Gaseosas',
                price: '$1.50',
                description_es: 'Coca Cola, Sprite, Guitig.',
                description_en: 'Coca Cola, Sprite, Guitig.',
                img: '',
                popular: true
            },
            {
                name: 'Batidos de Frutas',
                price: '$3.00',
                description_es: 'Base leche + fruta de temporada.',
                description_en: 'Milk base + seasonal fruit.',
                img: '',
                popular: true
            },
            {
                name: 'Jugo Natural de Frutas',
                price: '$2.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Limonada frapeada de hierbabuena',
                price: '$3.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: true
            },
            {
                name: 'Pink Lemonade',
                price: '$2.50',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Milkshake',
                price: '$4.00',
                description_es: 'Helado de vainilla + leche + topping + whipped cream (300 ml). Sabores: Vainilla, Frutilla, Caramelo, Oreo.',
                description_en: 'Vanilla ice cream + milk + topping + whipped cream (300 ml). Flavors: Vanilla, Strawberry, Caramel, Oreo.',
                img: '',
                popular: false
            },
            {
                name: 'Cerveza Nacional',
                price: '$3.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Cerveza Artesanal',
                price: '$4.50',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Mojito',
                price: '$5.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Mimosa',
                price: '$3.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Tinto de Verano',
                price: '$5.00',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Margarita',
                price: '$6.50',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Piña Colada',
                price: '$6.50',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Copa de Vino',
                price: '$3.50',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            },
            {
                name: 'Michelada',
                price: '+$1.50 adicional',
                description_es: '',
                description_en: '',
                img: '',
                popular: false
            }
        ]
    }
];