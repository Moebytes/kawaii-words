(() => {
"use strict";
var __webpack_modules__ = ({
21(__unused_rspack_module, __unused_rspack___webpack_exports__, __webpack_require__) {

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(848);
// EXTERNAL MODULE: ./node_modules/react-dom/client.js
var client = __webpack_require__(338);
// EXTERNAL MODULE: ./node_modules/react-router/dist/development/chunk-RDDDY3DX.mjs
var chunk_RDDDY3DX = __webpack_require__(305);
// EXTERNAL MODULE: ./node_modules/react-redux/dist/react-redux.mjs
var react_redux = __webpack_require__(468);
// EXTERNAL MODULE: ./node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs + 3 modules
var redux_toolkit_modern = __webpack_require__(764);
;// CONCATENATED MODULE: ./reducers/themeReducer.ts


const themeSlice = (0,redux_toolkit_modern/* .createSlice */.Z0)({
    name: "theme",
    initialState: {
        theme: "light"
    },
    reducers: {
        setTheme: (state, action)=>{
            state.theme = action.payload;
        }
    }
});
const { setTheme: themeReducer_setTheme } = themeSlice.actions;
const useThemeSelector = ()=>{
    const selector = react_redux/* .useSelector.withTypes */.d4.withTypes();
    return {
        theme: selector((state)=>state.theme.theme)
    };
};
const useThemeActions = ()=>{
    const dispatch = react_redux/* .useDispatch.withTypes */.wA.withTypes()();
    return {
        setTheme: (state)=>dispatch(themeReducer_setTheme(state))
    };
};
/* export default */ const themeReducer = (themeSlice.reducer);

;// CONCATENATED MODULE: ./store.ts


const store = (0,redux_toolkit_modern/* .configureStore */.U1)({
    reducer: {
        theme: themeReducer
    }
});

/* export default */ const store_0 = (store);

// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(540);
;// CONCATENATED MODULE: ./LocalStorage.tsx


const lightColorList = {
    "--bg": "#ffffff",
    "--titlebarBG": "#ff69b2",
    "--buttonStroke": "#ff3ea5",
    "--buttonBG": "#ff97ce",
    "--titleText": "#ffffff",
    "--text": "#000000",
    "--buttonText": "#000000"
};
const darkColorList = {
    "--bg": "#000000",
    "--titlebarBG": "#ff69b2",
    "--buttonStroke": "#ff3ea5",
    "--buttonBG": "#ff97ce",
    "--titleText": "#ffffff",
    "--text": "#ffffff",
    "--buttonText": "#000000"
};
const LocalStorage = ()=>{
    const { theme } = useThemeSelector();
    const { setTheme } = useThemeActions();
    (0,react.useEffect)(()=>{
        if (typeof window === "undefined") return;
        const colorList = theme.includes("light") ? lightColorList : darkColorList;
        for(let i = 0; i < Object.keys(colorList).length; i++){
            const key = Object.keys(colorList)[i];
            const color = Object.values(colorList)[i];
            document.documentElement.style.setProperty(key, color);
        }
    }, [
        theme
    ]);
    (0,react.useEffect)(()=>{
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) setTheme(savedTheme);
    }, []);
    (0,react.useEffect)(()=>{
        localStorage.setItem("theme", theme);
    }, [
        theme
    ]);
    return null;
};
/* export default */ const LocalStorage_0 = (LocalStorage);

;// CONCATENATED MODULE: ./assets/svg/star.svg
const star_namespaceObject = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTYiIGhlaWdodD0iNTYiIHZpZXdCb3g9IjAgMCA1NiA1NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI3LjQzNDMgMC43MDA2ODdDMjcuNDM0MyAxLjUzODM4IDI2LjEyNjkgOC44MjMwMSAyNS42MDExIDEwLjkxNTNDMjIuOTYyMSAyMS40MTU5IDE5LjAzNjkgMjQuNDM2MyA0Ljk2NjUgMjYuNzk0MUMzLjQwNTU4IDI3LjA1NTUgMS43MjA0MSAyNy4zMTY1IDEuMjIxODYgMjcuMzczN0MwLjMyODY3IDI3LjQ3NjQgLTAuMDUwMzY2OCAyNy43NDk4IDAuNzAwNjExIDI3Ljc0OThDMS41MzgzMSAyNy43NDk4IDguODIyOTMgMjkuMDU3MSAxMC45MTUyIDI5LjU4M0MyMC4yMTI4IDMxLjkxOTYgMjMuNTM5MyAzNS4zNjE5IDI1Ljc1NzcgNDQuOTQxOEMyNi4zMDI2IDQ3LjI5NDkgMjcuNDM0MyA1My43NDcgMjcuNDM0MyA1NC41MDA3QzI3LjQzNDMgNTQuNzAzMSAyNy41MDUzIDU0Ljg2ODggMjcuNTkyIDU0Ljg2ODhDMjcuNjc4NyA1NC44Njg4IDI3Ljc0OTcgNTQuNzAzMSAyNy43NDk3IDU0LjUwMDdDMjcuNzQ5NyA1My44MjEgMjguODU5NCA0Ny40MDE1IDI5LjM0ODQgNDUuMjUxQzMxLjY3NjcgMzUuMDE2MSAzNS4yNjg0IDMxLjUwMzEgNDUuNzIzOSAyOS4yMzRDNDcuNzQ1MSAyOC43OTU0IDUzLjkyODEgMjcuNzQ5OCA1NC41MDA2IDI3Ljc0OThDNTQuNzAzIDI3Ljc0OTggNTQuODY4NyAyNy42Nzg4IDU0Ljg2ODcgMjcuNTkyMUM1NC44Njg3IDI3LjUwNTQgNTQuNjk1MyAyNy40MzQ0IDU0LjQ4MzQgMjcuNDM0NEM1My42ODEzIDI3LjQzNDQgNDYuNDg4OCAyNi4xNTE5IDQ0LjM3ODYgMjUuNjMyN0MzMy44MzQ5IDIzLjAzODEgMzAuNzUgMTkuMDUwOCAyOC4zOSA0Ljk2NjU4QzI4LjEyODYgMy40MDU2NiAyNy44Njc2IDEuNzIwNDkgMjcuODEwNCAxLjIyMTk0QzI3LjcwNzcgMC4zMjg3NDYgMjcuNDM0MyAtMC4wNTAyOTA1IDI3LjQzNDMgMC43MDA2ODdaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==";
;// CONCATENATED MODULE: ./components/styles/titlebar.less
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ./components/TitleBar.tsx





const TitleBar = ()=>{
    const { theme } = useThemeSelector();
    const { setTheme } = useThemeActions();
    const changeTheme = ()=>{
        setTheme(theme === "light" ? "dark" : "light");
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "titlebar",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "title",
                children: "Kawaii Words"
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("img", {
                className: "title-icon",
                src: star_namespaceObject,
                onClick: changeTheme
            })
        ]
    });
};
/* export default */ const components_TitleBar = (TitleBar);

;// CONCATENATED MODULE: ./components/styles/generatebar.less
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ./components/GenerateBar.tsx



const GenerateBar = (param)=>{
    let { setTrigger } = param;
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "generatebar",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
            className: "generate-button",
            onClick: ()=>setTrigger(true),
            children: "Generate"
        })
    });
};
/* export default */ const components_GenerateBar = (GenerateBar);

;// CONCATENATED MODULE: ./components/styles/words.less
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ./assets/json/words.json
var json_words_namespaceObject = JSON.parse('["abalone","acacia","accent","acceptance","accessory","accomplishment","acorn","actress","admire","admired","admiring","adorable","adorableness","adorably","adoration","adore","adorn","aesthetic","aesthetics","affection","affectionate","affectionately","affectionateness","agate","agateware","aggretsuko","airbrush","akemi","alabaster","album","alchemy","alfalfa","allspice","allure","alluring","alluringly","alluringness","almond","aloe","alpaca","altar","amaranth","amaryllis","amber","amethyst","ami","amiable","amiableness","amiably","amity","amorous","amorously","amorousness","amuse","amused","amusing","anemone","angel","angelic","angelica","animate","animated","animating","animation","anime","anise","anorak","anpan","ant","antelope","apparel","appealing","appealingly","appealingness","appease","appeasing","appreciate","appreciation","appreciative","appreciatively","appreciativeness","aquamarine","armoire","aroma","arrange","art","artifice","artist","artistic","as","ash","ashes","astilbe","atelier","atmosphere","attraction","auburn","aura","aureole","aurora","autumn","azure","azusa","baboon","backdrop","badge","badger","badtzmaru","bag","bake","baked","baker","bakery","baking","balance","ballerina","ballet","balloon","ballooning","balm","bamboo","banana","bangle","barberry","bark","barn","barrette","bashful","bashfully","bashfulness","basil","basket","bassinet","bath","bathe","bathing","bathrobe","bead","beaded","beading","beadwork","beaming","beamingly","bear","beauteous","beauteously","beauteousness","beautiful","beautifully","beautifulness","beauty","beaver","bedeck","bedevil","bedroom","bee","bees","befriend","begonia","beguiling","beguilingly","bejewel","bell","belladonna","bellflower","beloved","belt","bento","bergamot","berry","beryl","besom","bespangle","besprinkle","betrothal","bewitch","bewitching","bib","bibelot","big","bigness","birch","bird","birder","birthday","biscuit","bishoujo","bishounen","bisque","blackberry","blackbird","blithe","blithely","blitheness","blither","bloom","blossom","blouse","bluebell","blueberry","bluebird","bluebonnet","blush","blushing","blushingly","boa","boardwalk","bobbin","bodice","body","bonbon","bonnet","bonniness","bonny","bonnyish","book","bookworm","bottle","bouquet","boutonniere","bow","bracelet","braid","braided","braiding","bread","breadbox","bright","brighten","brightening","brightish","brightly","brightness","brilliant","brilliantly","brilliantness","brioche","brocade","brooch","broom","brownie","brush","brushed","brushes","brushing","bubble","bubbling","bubbly","buckle","buckwheat","bud","buffalo","buffoonery","bulrush","bunny","bunting","buoyant","buoyantly","buoyantness","burgundy","bustle","butterfly","button","buttonhole","buttons","cabaret","cabochon","cacao","cacophony","cake","calico","calligraphy","camellia","camembert","cameo","camisole","camomile","canary","candle","candlestick","candy","cane","cantaloupe","canvas","cap","capes","captivate","captivating","captivatingly","capybara","carafe","carapace","cardamom","cardigan","care","carefree","caress","caressing","carmine","carnation","cashmere","cassis","casual","casually","casualness","catnip","cattail","cauliflower","caveat","cel","celadon","celebrate","celebrated","celebratory","celestial","celestially","celestialness","celestite","cerise","chamois","chan","chard","charlotte","charm","charming","charmingly","charmingness","chaste","chastely","chasteness","chateau","cheek","cheerful","cheerfully","cheerfulness","cheese","cheetah","cherish","cherishing","cherry","cherubic","chestnut","chibi","chibiusa","chic","chickadee","chickweed","chicness","chiffon","chiffonier","chihuahua","child","childlike","childlikeness","chime","chinchilla","chintz","chip","chipmunk","chips","chirp","chirping","chirrup","chivalry","chococat","chocolate","choker","chortle","chrysalis","chrysanthemum","chuckle","cicada","cinnamon","cinnamoroll","circle","citrine","citrus","clambake","clap","claret","class","classes","classic","clay","clean","cleaner","cleanish","cleanly","cleanness","clematis","cloche","clothe","clothes","clothing","cloud","clover","cloverleaf","cluck","coax","coaxing","cobweb","cockatoo","cocoa","coconut","collar","color","colored","colorful","colorfully","colorfulness","coloring","colors","comeliness","comely","comfort","comforting","comfy","companionable","companionableness","companionably","compliment","confection","confectionery","console","consoling","contented","contentedly","contentedness","contour","cook","cooking","coquette","corgi","cornflower","cornhusk","cornice","cornucopia","corsage","corset","cosmos","cosset","costume","cotillion","cotton","cottontail","cowrie","cozier","coziness","cozy","craft","cranberry","crane","crape","create","crepe","crewel","cricket","crimp","crimping","crinoline","crochet","crocheting","crocus","croquet","crumpet","crystal","cucumber","cuddle","cuddly","cuff","cupcake","curio","curl","curled","curling","currant","curvy","cushion","cute","cutely","cuteness","cuticle","cutie","cygnet","daffodil","dahlia","daifuku","daintiness","dainty","daisy","damask","damson","dance","dancing","dandelion","dango","darling","darlingly","darlingness","daub","daydream","daydreamer","dazzle","debonair","debonairly","debonairness","decorate","decorated","decoration","decorative","decoratively","decorativeness","deer","delectable","delectableness","delectably","delicate","delicately","delicateness","delight","delighted","delightful","delightfully","delightfulness","delighting","delphinium","demitasse","demure","demurely","demureness","denim","dentelle","desirable","desirableness","desirably","dessert","desu","dewberry","dewclaw","diadem","diamond","diary","dignified","dignifiedly","dignifiedness","dimity","dimple","dinnerware","dip","dipladenia","divine","divinely","divineness","diviner","dodo","dogwood","doily","doll","dollhouse","dollop","dolly","dolman","dolomite","doodad","doodle","doorknob","dorayaki","dormouse","dote","doted","doting","downy","dragonfly","drape","draw","drawing","dream","dreaminess","dreamy","dress","dressed","dressing","dulcet","dulcetly","dulcetness","duvet","dye","earnest","earnestly","earnestness","earring","easel","echidna","eclipse","eclogue","ecru","effervescent","effigy","efflorescence","eggcup","eggnog","elderberry","elegance","elegant","elegantly","elfin","elixir","ema","embellish","embellishment","embolden","embroider","embroidery","emery","emote","emotion","emotional","emotionally","empress","enamel","enamelware","enamored","enamoredness","enchant","enchanting","enchantingly","enchantingness","enchantment","endearing","endearingly","endearingness","endearment","engagement","engaging","engagingly","engagingness","enjoy","enjoying","enliven","enlivening","enthrall","enthralling","enthuse","enthusiastic","epaulet","epergne","ephemera","equinox","ermine","ermines","essence","esteem","etching","ethereal","ethereally","etherealness","euphonium","euphoria","eve","evening","evensong","event","evergreen","everlasting","excite","excited","excitement","exciting","explore","exploring","exquisite","exquisitely","exquisiteness","exuberant","exuberantly","exuberantness","exult","eyelet","eyewear","fabulous","fabulously","fabulousness","fairy","fairyland","fan","fancied","fancier","fanciful","fancifully","fancifulness","fancy","fancywork","fandango","fanfare","fantastic","fantasticly","fantasticness","fantasy","fashion","fashionable","fashionableness","fashionably","faun","favor","favorite","fawn","feather","felicity","felt","feltwork","feminine","femininely","feminineness","fenugreek","fern","festive","festively","festiveness","festivity","festoon","fetching","fetchingly","figurine","filigree","film","finch","fine","fineish","finely","fineness","finer","finery","finial","fit","fitly","fitness","flannel","flannels","flare","flatter","flattering","flattery","flea","fleck","fletcher","flirty","flit","fliting","flock","flocking","floral","florally","floret","flounce","flounder","flourish","flourishing","flourishment","flower","floweret","floweriness","flowerpot","flowery","fluffiness","fluffy","flummery","flute","flutter","fluttering","flyaway","folklore","fondant","fondle","fondling","fondue","footlight","footlights","foxglove","freesia","fresh","freshish","freshly","freshness","friendliness","friendly","frill","frilliness","frilly","frippery","frock","frolic","frolicsome","frolicsomely","frolicsomeness","frosting","fruit","fruitcake","fuchsia","fudge","fun","funest","fur","furbelow","furbish","furikake","furore","futon","fuzziness","fuzzy","gabardine","gachapon","galleon","garden","gardenia","garland","garment","garnet","garnets","gashapon","gauze","gazelle","gazette","genmaicha","gentian","gentle","gentleness","gently","geode","georgette","geranium","gerbil","geta","gherkin","giddiness","giddy","giddyish","gift","giggle","giggling","gingerbread","gingham","ginkgo","ginseng","gladden","glamorous","glamorously","glassware","glee","glen","glimmer","glint","glistening","glisteningly","glitter","glittering","gloss","glove","glow","glowing","goblet","goldfinch","goldfish","goldilocks","goldstone","gooseberry","gossamer","gourmand","gourmet","gown","grace","graceful","gracefully","gracefulness","granadilla","grand","grandly","grandness","grape","grapefruit","grass","grasshopper","gratitude","greenery","greengage","greeting","gremlin","griddle","grin","groom","grow","growed","growing","guava","gudetama","guffaw","guipure","gumbo","gumdrop","guppy","gurgle","gustatory","gypsy","haberdashery","haddock","hair","hairband","hairpin","halcyon","halfpenny","hanami","handcraft","handkerchief","handmade","handwork","hangyodon","happier","happiest","happiness","happy","harajuku","harlequin","harmonious","harmoniously","harmoniousness","harmonize","harmony","harpsichord","haruka","harvest","hat","hatbox","haze","hazel","hazelnut","headdress","headpiece","heart","heartfelt","heartful","heartfully","heartfulness","hearts","heartsome","heartsomely","heartsomeness","heather","heavenliness","heavenly","hedgehog","heel","heirloom","heliotrope","hello","hemstitch","henna","herb","heron","hibiscus","hickory","highness","hikari","hillock","hinata","hippo","hojicha","hollyhock","homespun","homura","honey","honeycomb","honeysuckle","hoodoo","hope","hosiery","hourglass","hug","huggable","humble","humbleness","humbler","humbly","hummingbird","hyacinth","hydrangea","ichigo","icicle","idol","idyllic","igloo","illuminate","illuminated","illuminating","illusionist","illustration","imagination","imaginative","imaginatively","imaginativeness","imagine","imagines","imagism","immaculate","immaculately","immaculateness","impression","impressive","impressively","impressiveness","impromptu","incense","indigo","indulge","indulging","infanta","infatuate","ink","inkling","inks","innocent","innocently","innocentness","inspiration","inspire","inspired","inspiring","interlace","intimacy","inu","inuyasha","iridescence","iris","ironwork","ironworks","irresistible","irresistibleness","irresistibly","islet","isthmus","ivory","jacinth","jade","jar","jasmine","jasper","jauntiness","jaunty","jelly","jester","jewel","jewelry","jingle","jingled","jingling","jodhpurs","jollify","josei","jostle","jovial","jovially","jovialness","joy","joyful","joyfully","joyfulness","jubilant","jubilantly","jubilate","jubilee","jujube","julep","juniper","jupiter","justness","kagami","kagome","kakigori","kaleidoscope","kaname","kangaroo","kawaii","keepsake","kerchief","kernel","keroppi","kestrel","kettle","keyboard","kikyo","kimono","kind","kindly","kindness","kinship","kiss","kissable","kissableness","kissing","kitsune","kitten","kitty","kiwi","knickknack","knit","knitting","knoll","knotwork","koala","kohlrabi","koi","konata","konpeito","korilakkuma","kotatsu","kouhai","kuma","kumquat","kuromi","kyoko","labradorite","lace","lacewing","lacework","lacquer","lacquering","ladybug","lagomorph","lamb","lambkin","lamp","lanolin","lapel","lark","larkspur","lath","laugh","laughing","launder","lavender","lavish","lavishing","leaf","leatherette","lemon","lemonade","lens","lentil","leotard","lettering","lilac","lilt","lily","linen","lingerie","linnet","lipstick","locket","locust","loganberry","lollipop","loom","lotus","lovable","lovableness","lovably","love","loveliness","lovely","loving","lovingly","lovingness","lucite","lullaby","lumberjack","luminous","luminously","luminousness","luna","lunaria","lunette","lupine","luster","lustrous","lustrously","lustrousness","luxuriate","macaroon","madder","madoka","madras","magazine","magical","magically","magnolia","majolica","make","making","makoto","mami","mandala","mandarin","mandrake","manga","mango","manicure","manju","mantilla","marabou","maraschino","marigold","marionette","mars","marvel","marzipan","mask","mason","massage","matcha","matinee","matsuri","mauve","mayflower","meadow","medallion","meditation","melange","mellifluous","mellifluously","mellifluousness","mellow","mellowly","mellowness","melonpan","melt","melted","melting","menagerie","mercury","meringue","merriness","merry","mesa","mesmerize","mica","miki","milk","milkmaid","milksop","millinery","mimic","mimosa","minako","mince","mineral","miniature","minikin","minnow","mint","minuet","mio","mirror","mirthful","mirthfully","mirthfulness","mischief","miso","mistletoe","mitten","miyuki","mochi","model","modeling","modest","modestly","modestness","moe","mofusand","moire","moleskin","mollusk","molly","monaka","moon","moonbeam","mooned","moonflower","moonglow","mooning","moonlight","moonlit","moonrise","moonstone","moppet","moray","morel","morning","mornings","morocco","motivate","mountain","mouse","mousse","mulberry","mullein","muscat","musette","music","musk","muslin","mustard","myrtle","nacre","naiad","nail","nainsook","nana","nankeen","nap","napkin","naruto","nasturtium","nativity","necklace","nectarine","needlework","negligee","neko","nepenthe","nepenthes","nephrite","nerikiri","ness","nestle","nestling","netting","nettle","nice","niceish","nicely","niceness","nicety","nifty","nightie","nightingale","nightshade","nihon","nihongo","nimble","nimbus","ninon","nipper","nippers","nippon","nisse","nit","nobby","noddy","nosegay","nostalgia","nougat","novel","novelty","nubile","nun","nurture","nutcracker","nutcrackers","nutmeg","nyan","nylon","nymphet","oasis","oatmeal","obento","obi","oblong","oboe","obscurity","octopus","odalisque","odyssey","okonomiyaki","oleander","olive","omamori","onigiri","opal","opaline","opera","orchid","origami","original","originally","originalness","ornament","ornate","ornately","ornateness","ornithology","otaku","otter","otterhound","ounce","outfit","outlandishness","outstanding","outstandingly","outstandingness","overalls","overjoy","overwhelming","overwhelmingly","overwhelmingness","owl","owlet","oxalis","oxford","pacific","pageant","paillette","paint","painted","painting","paisley","palette","palfrey","palomino","pamper","pampered","pannier","pansy","papaya","paper","papoose","parasol","party","parure","passion","passionate","passionately","passionateness","passionflower","pasteboard","pastel","pastiche","patch","patchwork","patina","patisserie","peach","peachiness","peachy","pearl","pearliness","pearly","pebble","pegasus","peignoir","pelican","pelisse","pelmet","pendant","penmanship","peony","peppercorn","peppermint","peppiness","peppy","percale","perfume","perfumed","periwinkle","persimmon","pet","petal","petit","petite","petiteness","petticoat","petticoated","petulantly","petunia","photograph","photography","piano","picnic","picture","picturesque","picturesquely","picturesqueness","pie","pillow","pin","pinball","pincushion","pine","pineapple","pink","pinkeye","pinkness","pippin","pistachio","pitaya","pitch","placket","plaid","plaited","play","playful","playfully","playfulness","pleasant","pleasantish","pleasantly","pleasantness","please","pleasedly","pleasedness","pleasing","pleat","plum","plumage","plumpness","plush","pochacco","pocket","pocky","poem","poetry","poinsettia","point","polished","polishedly","polishedness","pomander","pomelo","pompompurin","pompon","pony","pop","poplin","popover","poppet","poppy","porcelain","porcupine","portrait","pose","posing","positive","positively","positiveness","posset","postage","posy","potpourri","potter","pottery","pounce","pounced","pouncing","powder","praline","prawn","precious","preciously","preciousness","preen","present","prettiness","pretty","prettyish","primness","primp","primrose","princess","prink","print","prismatic","prong","prose","prunella","pudding","puffball","puffed","puffy","pulchritudinous","pulse","pumpkin","puppetry","puppy","purify","purikura","purin","purl","purr","purring","purse","pursuivant","puzzle","quaint","quaintish","quaintly","quaintness","quilling","quillwork","quilt","quilted","quilting","quince","quincunx","quinine","rabbit","rabbitry","raccoon","raceme","radiant","radiantly","radiate","radiated","raffia","ragamuffin","ragtime","raisin","rambutan","ramen","ramune","ranunculus","rapier","rapture","rapturous","rapturously","rapturousness","raspberry","ravishing","ravishingly","rayon","read","reading","reassure","reassured","reassuring","redbud","redwood","refined","refinedly","refinedness","refreshing","refreshingly","refreshingness","regalia","regatta","rei","rejoice","rejoicing","relax","relaxed","relish","renown","reputable","reputableness","reputably","resplendent","resplendently","reticule","revere","revered","rhapsodize","rhinestone","rhinoceros","rhubarb","ribbon","rice","rickrack","rickshaw","riddle","rilakkuma","rin","ringlet","ringleted","ringtail","ritsu","rockery","rococo","roebuck","romance","romancing","romantic","romanticly","romanticness","rose","rosebud","rosette","rosier","rosiness","rosy","rotunda","rouge","routine","roving","rubellite","rubicund","rubidium","ruby","ruche","ruching","ruefulness","ruffle","ruffled","rumination","russet","rutabaga","rutile","sable","saccharine","saccharineish","saccharinely","sachet","sacrifice","sacrificing","safflower","saffron","sagacity","sailcloth","sailor","sakamoto","sakura","salmagundi","sama","samite","samovar","sampler","san","sandman","sandpiper","sandworm","sanrio","sarsaparilla","sash","sasuke","satin","satinette","satiny","sauceboat","saucer","sauerkraut","savarin","savoy","sayaka","scallop","scalloping","scarab","scarf","scarlet","school","scilla","scintilla","scintillating","scintillatingly","scrawl","scrimshaw","scroll","scumble","seed","seersucker","seinen","senpai","sequin","seraph","seraphim","seraphina","serenade","serendipity","serene","serenely","sereneness","sericulture","sesquipedalian","sesshomaru","sew","sewed","sewing","shabby","shadow","shantung","shape","shawl","shell","shellac","sherbet","sherry","shier","shiest","shimmer","shimmering","shining","shiningly","shiningness","shipshape","shirokuma","shirring","shirt","shirting","shoe","shoehorn","shoelace","shoji","shonen","shoofly","shop","shoujo","shoyu","shrew","shrewdness","shrub","shy","shyer","shyish","shyly","shyness","silhouette","silk","silkiness","silkwork","silkworm","silky","silliness","silly","sillyish","silver","silverfish","silveriness","silverpoint","silverware","silvery","simper","simple","simpleness","simpler","simplicity","simply","sincere","sincerely","sincereness","sinew","sing","singed","singing","siren","sister","sketch","sketching","skimmer","skirt","skittles","sleepiness","sleepy","slick","slicker","slickly","slickness","slipcase","slipper","smart","smartish","smartly","smartness","smidge","smile","smiling","smilingly","smilingness","smock","smocking","smooth","smoothing","snapdragon","snow","snowberry","snowdrop","snowflake","snowsuit","snuggle","soap","soapstone","soba","soda","soft","softener","softhearted","softheartedly","softheartedness","softish","softly","softness","solstice","song","sophisticated","sorority","sorrel","soubrette","souffle","soulful","soulfully","soulfulness","southpaw","souvenir","spangle","sparkle","sparkleberry","sparkliness","sparkling","sparklingly","sparklingness","sparkly","sparrow","spatter","spearmint","specimen","speckle","spectacle","spectacles","spellbound","spin","spined","spinel","spinet","splendid","splendidly","splendidness","spool","spoon","sporran","sprig","sprightliness","sprightly","springtime","sprinkle","sprinkled","sprinkling","sprout","sprouting","spruce","spry","squeeze","squeezing","squirrel","star","starflower","starfruit","starlet","starlight","starlights","starling","starshine","stateliness","stately","stationery","statuesque","statuesquely","statuesqueness","steeplechase","stephanotis","stereoscope","stick","sticks","stiletto","stitch","stitchery","stitching","stocking","stork","story","storybook","strass","strawberry","strew","striation","studied","study","stunning","stunningly","style","styling","sublime","sublimed","sublimely","sublimeness","sublimer","sugar","sugariness","sugarplum","sumac","sumptuous","sumptuously","sumptuousness","sunbeam","sunbonnet","sundae","sundew","sundial","sunflower","sunniness","sunny","sunshine","superb","superbly","superbness","supernova","supportive","surprise","surprising","sushi","swaddle","swan","sweater","sweet","sweetbread","sweeten","sweetener","sweetening","sweetie","sweetish","sweetly","sweetmeat","sweetness","sweetshop","sweetwater","swimsuit","swing","swirl","swizzle","sycamore","syrup","tabi","table","tables","taffeta","taiyaki","takoyaki","tale","tales","talisman","tamale","tangerine","tanuki","tapestry","tapir","tartlet","tatami","tatting","tea","teaberry","teacake","teacup","teapot","teatime","teddy","teeter","tempura","tender","tenderer","tenderish","tenderly","tenderness","terrarium","terrific","terrificly","terrificness","textile","thankful","thankfully","thankfulness","thimble","thoughtful","thoughtfully","thoughtfulness","thrill","thrilling","thrillingly","thrillingness","thyme","tiara","tidiness","tidy","tingle","tingling","tininess","tinsel","tint","tinted","tinting","tintinnabulation","tiny","tissue","toast","toaster","toe","toffee","tofu","toilette","tokage","tomatillo","tomoe","topaz","topiary","topper","torii","tortoise","totter","toucan","towel","toy","toyshop","trillium","trim","trimer","trimly","trimness","trinket","trinketry","trousseau","trove","truffle","tsukasa","tulip","tulipwood","tulle","turmeric","turnip","turtledove","tutu","tweed","twill","twine","twinkle","twinkles","twinkling","twirl","twopence","tyke","tyrannosaur","udon","unassuming","unassumingly","unassumingness","unblemished","unblemishedness","undergarment","unguent","unicorn","uniform","unison","universalism","unpretentious","unpretentiously","unpretentiousness","unselfishness","upbeat","updo","upholster","upholstered","upholstery","uplifting","upliftingly","upliftingness","urn","usagi","usahana","valance","valentine","valkyrie","vanilla","vanity","veil","velvet","venus","vernal","vest","vestment","vibrant","vibrantly","victorian","vicuna","vintage","vinyl","violet","violin","vision","vivacious","vivaciously","vivaciousness","vixen","vogue","voice","voile","votive","wafer","wagashi","waistcoat","wallpaper","waltz","wander","wandering","wardrobe","warm","warmer","warmish","warmly","warmness","washi","wasp","watch","waxwing","waxwork","wedding","whelk","whimsical","whimsically","whimsicalness","whippet","whirligig","whitebait","whitecap","whitefish","wholesome","wholesomely","wholesomeness","willow","window","wineglass","wing","winsome","winsomely","winsomeness","winter","winterberry","wish","wished","wishing","wisteria","witch","wonder","wonderful","wonderfully","wonderfulness","wondrous","wondrously","wondrousness","wool","woolwork","workbasket","wreath","wren","xylophone","yakisoba","yakitori","yam","yarn","yarrow","yearbook","yellowhammer","yodel","yokan","youthful","youthfully","youthfulness","yucca","yui","yukata","yuki","yume","yumeiro","zephyr","zesty","zinnia","zori"]')
;// CONCATENATED MODULE: ./components/Words.tsx




const Words = (param)=>{
    let { trigger, setTrigger } = param;
    const [words, setWords] = (0,react.useState)([]);
    const updateWords = ()=>{
        const shuffled = [
            ...json_words_namespaceObject
        ];
        for(let i = shuffled.length - 1; i > 0; i--){
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [
                shuffled[j],
                shuffled[i]
            ];
        }
        setWords(shuffled.slice(0, 5));
    };
    (0,react.useEffect)(()=>{
        updateWords();
    }, []);
    (0,react.useEffect)(()=>{
        if (trigger) {
            updateWords();
            setTrigger(false);
        }
    }, [
        trigger
    ]);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "words",
        children: words.map((word, index)=>/*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                className: "word",
                children: word
            }, index))
    });
};
/* export default */ const components_Words = (Words);

;// CONCATENATED MODULE: ./index.less
// extracted by css-extract-rspack-plugin

;// CONCATENATED MODULE: ./App.tsx







const App = ()=>{
    const [trigger, setTrigger] = (0,react.useState)(false);
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "app",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)(LocalStorage_0, {}),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_TitleBar, {}),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_GenerateBar, {
                setTrigger: setTrigger
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(components_Words, {
                trigger: trigger,
                setTrigger: setTrigger
            })
        ]
    });
};
/* export default */ const App_0 = (App);

;// CONCATENATED MODULE: ./index.tsx






const root = (0,client.createRoot)(document.getElementById("app"));
root.render(/*#__PURE__*/ (0,jsx_runtime.jsx)(chunk_RDDDY3DX/* .BrowserRouter */.Kd, {
    children: /*#__PURE__*/ (0,jsx_runtime.jsx)(react_redux/* .Provider */.Kq, {
        store: store_0,
        stabilityCheck: "never",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(App_0, {})
    })
}));


},

});
// The module cache
var __webpack_module_cache__ = {};

// The require function
function __webpack_require__(moduleId) {

// Check if module is in cache
var cachedModule = __webpack_module_cache__[moduleId];
if (cachedModule !== undefined) {
return cachedModule.exports;
}
// Create a new module (and put it into the cache)
var module = (__webpack_module_cache__[moduleId] = {
exports: {}
});
// Execute the module function
__webpack_modules__[moduleId](module, module.exports, __webpack_require__);

// Return the exports of the module
return module.exports;

}

// expose the modules object (__webpack_modules__)
__webpack_require__.m = __webpack_modules__;

// webpack/runtime/create_fake_namespace_object
(() => {
var getProto = Object.getPrototypeOf ? (obj) => (Object.getPrototypeOf(obj)) : (obj) => (obj.__proto__);
var leafPrototypes;
// create a fake namespace object
// mode & 1: value is a module id, require it
// mode & 2: merge all properties of value into the ns
// mode & 4: return value when already ns object
// mode & 16: return value when it's Promise-like
// mode & 8|1: behave like require
__webpack_require__.t = function(value, mode) {
	if(mode & 1) value = this(value);
	if(mode & 8) return value;
	if(typeof value === 'object' && value) {
		if((mode & 4) && value.__esModule) return value;
		if((mode & 16) && typeof value.then === 'function') return value;
	}
	var ns = Object.create(null);
  __webpack_require__.r(ns);
	var def = {};
	leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
	for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
		Object.getOwnPropertyNames(current).forEach((key) => { def[key] = () => (value[key]) });
	}
	def['default'] = () => (value);
	__webpack_require__.d(ns, def);
	return ns;
};
})();
// webpack/runtime/define_property_getters
(() => {
__webpack_require__.d = (exports, definition) => {
	for(var key in definition) {
        if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
            Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
        }
    }
};
})();
// webpack/runtime/has_own_property
(() => {
__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
})();
// webpack/runtime/make_namespace_object
(() => {
// define __esModule on exports
__webpack_require__.r = (exports) => {
	if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
	}
	Object.defineProperty(exports, '__esModule', { value: true });
};
})();
// webpack/runtime/on_chunk_loaded
(() => {
var deferred = [];
__webpack_require__.O = (result, chunkIds, fn, priority) => {
	if (chunkIds) {
		priority = priority || 0;
		for (var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--)
			deferred[i] = deferred[i - 1];
		deferred[i] = [chunkIds, fn, priority];
		return;
	}
	var notFulfilled = Infinity;
	for (var i = 0; i < deferred.length; i++) {
		var [chunkIds, fn, priority] = deferred[i];
		var fulfilled = true;
		for (var j = 0; j < chunkIds.length; j++) {
			if (
				(priority & (1 === 0) || notFulfilled >= priority) &&
				Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))
			) {
				chunkIds.splice(j--, 1);
			} else {
				fulfilled = false;
				if (priority < notFulfilled) notFulfilled = priority;
			}
		}
		if (fulfilled) {
			deferred.splice(i--, 1);
			var r = fn();
			if (r !== undefined) result = r;
		}
	}
	return result;
};

})();
// webpack/runtime/jsonp_chunk_loading
(() => {

      // object to store loaded and loading chunks
      // undefined = chunk not loaded, null = chunk preloaded/prefetched
      // [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
      var installedChunks = {"410": 0,};
      __webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
// install a JSONP callback for chunk loading
var __rspack_jsonp = (parentChunkLoadingFunction, data) => {
	var [chunkIds, moreModules, runtime] = data;
	// add "moreModules" to the modules object,
	// then flag all "chunkIds" as loaded and fire callback
	var moduleId, chunkId, i = 0;
	if (chunkIds.some((id) => (installedChunks[id] !== 0))) {
		for (moduleId in moreModules) {
			if (__webpack_require__.o(moreModules, moduleId)) {
				__webpack_require__.m[moduleId] = moreModules[moduleId];
			}
		}
		if (runtime) var result = runtime(__webpack_require__);
	}
	if (parentChunkLoadingFunction) parentChunkLoadingFunction(data);
	for (; i < chunkIds.length; i++) {
		chunkId = chunkIds[i];
		if (
			__webpack_require__.o(installedChunks, chunkId) &&
			installedChunks[chunkId]
		) {
			installedChunks[chunkId][0]();
		}
		installedChunks[chunkId] = 0;
	}
	
	return __webpack_require__.O(result);
	
};

var chunkLoadingGlobal = self["webpackChunkkawaii_word_generator"] = self["webpackChunkkawaii_word_generator"] || [];
chunkLoadingGlobal.forEach(__rspack_jsonp.bind(null, 0));
chunkLoadingGlobal.push = __rspack_jsonp.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));

})();
// startup
// Load entry module and return exports
// This entry module depends on other loaded chunks and execution need to be delayed
var __webpack_exports__ = __webpack_require__.O(undefined, ["783", "535", "88"], () => __webpack_require__(21));
__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
})()
;