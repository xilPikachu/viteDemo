<script setup lang="ts">
/**
 * 实现支持下列接口的「快照数组」- SnapshotArray：

SnapshotArray(int length) - 初始化一个与指定长度相等的 类数组 的数据结构。初始时，每个元素都等于 0。
void set(index, val) - 会将指定索引 index 处的元素设置为 val。
int snap() - 获取该数组的快照，并返回快照的编号 snap_id（快照号是调用 snap() 的总次数减去 1）。
int get(index, snap_id) - 根据指定的 snap_id 选择快照，并返回该快照指定索引 index 的值。
 

示例：

输入：["SnapshotArray","set","snap","set","get"]
     [[3],[0,5],[],[0,6],[0,0]]
输出：[null,null,0,null,5]
解释：
SnapshotArray snapshotArr = new SnapshotArray(3); // 初始化一个长度为 3 的快照数组
snapshotArr.set(0,5);  // 令 array[0] = 5
snapshotArr.snap();  // 获取快照，返回 snap_id = 0
snapshotArr.set(0,6);
snapshotArr.get(0,0);  // 获取 snap_id = 0 的快照中 array[0] 的值，返回 5

*/
// prettier-ignore
const method = [
    'SnapshotArray', 'set', 'snap', 'get', 'get', 'snap', 'snap', 'get', 'get', 'get', 'snap', 'set',
    'set', 'snap', 'set', 'set', 'get', 'set', 'snap', 'snap', 'get', 'set', 'snap', 'snap', 'snap',
    'set', 'get', 'set', 'snap', 'get', 'snap', 'snap', 'get', 'get', 'set', 'snap', 'snap', 'set',
    'get', 'snap', 'set', 'set', 'snap', 'set', 'set', 'get', 'set', 'get', 'set', 'snap', 'snap',
    'set', 'set', 'get', 'snap', 'set', 'set', 'set', 'get', 'set', 'get', 'get', 'get', 'get',
    'set', 'snap', 'get', 'snap', 'get', 'snap', 'set', 'get', 'set', 'snap', 'get', 'snap', 'set',
    'get', 'set', 'get', 'set', 'set', 'snap', 'set', 'get', 'get', 'get', 'get', 'set', 'snap',
    'snap', 'get', 'snap', 'get', 'get', 'snap', 'snap', 'get', 'get', 'get', 'set', 'get', 'set',
    'set', 'get', 'snap', 'get', 'snap', 'snap', 'get', 'set', 'snap', 'get', 'get', 'set', 'get',
    'set', 'snap', 'get', 'set', 'get', 'get', 'snap', 'get', 'set', 'set', 'get', 'set', 'get',
    'get', 'set', 'set', 'get', 'snap', 'get', 'get', 'snap', 'set', 'set', 'snap', 'get', 'get',
    'snap', 'get', 'set', 'set', 'snap', 'set', 'snap', 'get', 'snap', 'snap', 'snap', 'snap', 'set',
    'snap', 'get', 'set', 'snap', 'get', 'get', 'snap', 'snap', 'get', 'set', 'get', 'set', 'get',
    'get', 'snap', 'get', 'get', 'get', 'get', 'get', 'snap', 'get', 'set', 'get', 'get', 'snap',
    'set', 'set', 'set', 'get', 'snap', 'snap', 'set', 'snap', 'get', 'snap', 'snap', 'get', 'snap',
    'snap', 'get', 'set', 'set', 'get', 'get', 'set', 'get', 'snap', 'set', 'get', 'get', 'snap',
    'set', 'get', 'get', 'snap', 'get', 'set', 'get', 'get', 'get', 'get', 'set', 'get', 'get',
    'set', 'snap', 'set', 'set', 'set', 'set', 'set', 'set', 'get', 'get', 'set', 'get', 'snap',
    'set', 'snap', 'set', 'snap', 'set', 'snap', 'get', 'snap', 'get', 'set', 'set', 'snap', 'snap',
    'snap', 'set', 'set', 'get', 'set', 'snap', 'get', 'get', 'get', 'snap', 'snap', 'snap', 'set',
    'set', 'snap', 'set', 'get', 'set', 'snap', 'get', 'snap', 'set', 'set', 'snap', 'snap', 'get',
    'snap', 'set', 'set', 'snap', 'snap', 'snap', 'set', 'snap', 'snap', 'set', 'set', 'get', 'set',
    'get', 'set', 'snap', 'snap', 'snap', 'set', 'get', 'get', 'get', 'snap', 'set', 'set', 'snap',
    'set', 'snap', 'set', 'get', 'snap', 'set', 'get', 'set', 'snap', 'snap', 'set', 'get', 'snap',
    'snap', 'snap', 'get', 'get', 'set', 'get', 'set', 'get', 'snap', 'get', 'set', 'get', 'set',
    'get', 'snap', 'set', 'set', 'get', 'set', 'snap', 'snap', 'snap', 'snap', 'set', 'set', 'snap',
    'snap', 'get', 'snap', 'set', 'get', 'snap', 'snap', 'snap', 'snap', 'set', 'snap', 'set', 'get',
    'get', 'get', 'get', 'set', 'set', 'snap', 'snap', 'get', 'snap', 'snap', 'snap', 'snap', 'set',
    'snap', 'snap', 'set', 'get', 'set', 'set', 'get', 'snap', 'snap', 'set', 'snap', 'set', 'snap',
    'get', 'set', 'get', 'get', 'snap', 'set', 'set', 'get', 'snap', 'snap', 'set', 'get', 'set',
    'get', 'get', 'set', 'set', 'set', 'set', 'get', 'snap', 'set', 'set', 'snap', 'get', 'snap',
    'snap', 'snap', 'snap', 'get', 'get', 'set', 'snap', 'snap', 'snap', 'set', 'set', 'set', 'snap',
    'set', 'get', 'get', 'get', 'snap', 'set', 'get', 'get', 'set', 'set', 'get', 'snap', 'snap',
    'set', 'set', 'get', 'snap', 'get', 'snap', 'snap', 'snap', 'snap', 'set', 'get', 'snap', 'set',
    'get', 'get', 'set', 'set', 'set', 'set', 'get', 'set', 'snap', 'set', 'get', 'get', 'get',
    'get', 'snap', 'get', 'set', 'snap', 'set', 'set', 'snap', 'get', 'get', 'set', 'get', 'get',
    'get', 'set', 'snap', 'get', 'get', 'set', 'get', 'get', 'set', 'get', 'get', 'set', 'get',
    'get', 'get', 'snap', 'snap', 'snap', 'snap', 'set', 'set', 'get', 'get', 'get', 'set', 'get',
    'set', 'set', 'snap', 'set', 'set', 'set', 'snap', 'set', 'get', 'set', 'snap', 'get', 'set',
    'set', 'get', 'snap', 'set', 'set', 'get', 'get', 'snap', 'snap', 'snap', 'snap', 'get', 'get',
    'snap', 'snap', 'get', 'set', 'get', 'snap', 'get', 'snap', 'set', 'get', 'set', 'set', 'snap',
    'set', 'snap', 'get', 'set', 'get', 'get', 'snap', 'set', 'get', 'snap', 'snap', 'get', 'set',
    'set', 'get', 'set', 'get', 'get', 'set', 'snap', 'snap', 'snap', 'set', 'snap', 'snap', 'set',
    'get', 'get', 'set', 'get', 'set', 'get', 'set', 'snap', 'snap', 'get', 'get', 'snap', 'set',
    'set', 'snap', 'get', 'snap', 'get', 'get', 'set', 'set', 'set', 'set', 'set', 'snap', 'snap',
    'snap', 'snap', 'set', 'set', 'set', 'get', 'get', 'snap', 'set', 'get', 'snap', 'set', 'get',
    'snap', 'set', 'set', 'set', 'snap', 'snap', 'get', 'snap', 'set', 'snap', 'snap', 'get', 'set',
    'set', 'set', 'get', 'get', 'get', 'snap', 'get', 'get', 'get', 'snap', 'snap', 'get', 'set',
    'get', 'get', 'snap', 'set', 'snap', 'set', 'get', 'set', 'snap', 'set', 'snap', 'get', 'snap',
    'set', 'snap', 'set', 'snap', 'set', 'snap', 'snap', 'snap', 'set', 'snap', 'set', 'snap', 'set',
    'set', 'snap', 'set', 'set', 'set', 'set', 'set', 'set', 'set', 'get', 'set', 'get', 'snap',
    'snap', 'snap', 'get', 'get', 'set', 'snap', 'set', 'set', 'set', 'set', 'snap', 'snap', 'snap',
    'get', 'set', 'set', 'get', 'get', 'set', 'get', 'get', 'set', 'get', 'get', 'get', 'snap',
    'snap', 'get', 'get', 'snap', 'get', 'get', 'get', 'set', 'get', 'snap', 'set', 'get', 'snap',
    'set', 'get', 'snap', 'set', 'get', 'set', 'set', 'get', 'snap', 'get', 'set', 'set', 'snap',
    'get', 'get', 'snap', 'set', 'get', 'get', 'snap', 'snap', 'snap', 'set', 'get', 'set', 'get',
    'get', 'snap', 'get', 'snap', 'get', 'set', 'set', 'get', 'snap', 'snap', 'get', 'snap', 'set',
    'snap', 'snap', 'snap', 'set', 'get', 'set', 'get', 'snap', 'set', 'snap', 'get', 'set', 'snap',
    'snap', 'snap', 'set', 'get', 'get', 'snap', 'snap', 'get', 'set', 'snap', 'get', 'set', 'get',
    'snap', 'get', 'set', 'set', 'get', 'snap', 'snap', 'get', 'get', 'get', 'snap', 'set', 'snap',
    'get', 'snap', 'get', 'set', 'snap', 'set', 'snap', 'set', 'get', 'snap', 'get', 'get', 'set',
    'set', 'snap', 'get', 'get', 'set', 'snap', 'snap', 'snap', 'snap', 'snap', 'set', 'snap', 'get',
    'get', 'get', 'get', 'get', 'snap', 'set', 'snap', 'snap', 'snap', 'set', 'get', 'set', 'get',
    'get', 'snap', 'snap', 'get', 'snap', 'get', 'snap', 'get', 'get', 'get', 'get', 'snap', 'set',
    'snap', 'get', 'get', 'set', 'snap', 'get', 'snap', 'get', 'get', 'get', 'snap', 'snap', 'set',
    'snap', 'get', 'set', 'get', 'get', 'get', 'get', 'set', 'get', 'snap', 'snap', 'snap', 'get',
    'set', 'snap', 'get', 'set', 'set', 'get', 'get', 'set', 'get', 'set', 'set', 'get', 'get',
    'set', 'set', 'snap', 'set', 'set', 'snap', 'set', 'set', 'snap', 'get', 'snap', 'get', 'get',
    'get', 'get', 'set', 'snap', 'snap', 'snap', 'set', 'set', 'get', 'get', 'get', 'get', 'set',
    'get', 'set', 'get', 'set', 'set', 'get', 'snap', 'snap', 'get', 'snap', 'get', 'set', 'get',
    'get', 'get', 'set', 'get', 'set', 'get', 'set', 'snap', 'set', 'set', 'set', 'set', 'set',
    'set', 'snap', 'snap', 'get', 'snap', 'set', 'set', 'snap', 'snap', 'get', 'set', 'set', 'get',
    'get', 'get', 'get', 'set', 'set', 'snap', 'snap', 'snap', 'snap', 'get', 'snap', 'get', 'get',
    'get', 'get', 'snap', 'set', 'get', 'set', 'set', 'get', 'set', 'snap', 'snap', 'get', 'set',
    'get', 'set', 'get', 'set', 'snap', 'snap', 'get', 'snap', 'get', 'snap', 'get', 'snap', 'get',
    'get', 'set', 'get', 'snap', 'get', 'snap', 'get', 'set', 'get', 'snap', 'set', 'set', 'get',
    'set', 'get', 'snap', 'snap', 'get', 'get', 'snap', 'set', 'set', 'get', 'get', 'get', 'snap',
    'set'
]

// prettier-ignore
const data = [
    [100], [15, 609711064], [], [69, 0], [89, 0], [], [], [16, 1], [96, 2], [85, 2], [], [95, 420384367],
    [60, 997252528], [], [7, 40664947], [56, 79385836], [46, 4], [16, 432130038], [], [], [14, 5],
    [31, 263684661], [], [], [], [41, 994726895], [71, 0], [85, 240948463], [], [46, 5], [], [], [97, 9],
    [93, 2], [55, 56299349], [], [], [56, 604068490], [11, 11], [], [54, 640701539], [10, 611631312], [],
    [53, 821631495], [87, 8017664], [30, 0], [77, 208991284], [50, 13], [59, 336167228], [], [],
    [17, 548297441], [92, 532295596], [45, 9], [], [42, 161135476], [34, 253784297], [67, 362719438],
    [4, 2], [30, 59934714], [24, 0], [98, 9], [20, 18], [79, 17], [10, 448733977], [], [38, 20], [], [84, 6],
    [], [32, 365629028], [9, 0], [27, 819096413], [], [43, 17], [], [76, 293979146], [36, 8],
    [7, 717657116], [6, 5], [79, 269451705], [4, 510290596], [], [51, 797753236], [78, 14], [32, 12],
    [24, 17], [35, 25], [54, 134755958], [], [], [27, 27], [], [90, 22], [42, 21], [], [], [79, 6], [2, 10],
    [69, 18], [77, 212120828], [30, 17], [3, 884505970], [60, 694511699], [68, 30], [], [4, 14], [], [],
    [53, 8], [22, 275071752], [], [49, 21], [10, 19], [69, 56548642], [42, 7], [50, 406867864], [], [78, 8],
    [54, 4837100], [47, 31], [39, 11], [], [44, 5], [81, 157468225], [22, 275165426], [86, 34],
    [57, 800117936], [43, 17], [34, 36], [81, 5262354], [19, 275287321], [73, 5], [], [5, 18], [48, 10], [],
    [52, 957214444], [61, 52400037], [], [20, 0], [71, 28], [], [52, 39], [98, 465068494], [29, 224035523],
    [], [26, 836872370], [], [29, 37], [], [], [], [], [28, 811098576], [], [34, 8], [58, 961684142], [],
    [43, 39], [58, 0], [], [], [15, 22], [94, 670701570], [60, 45], [6, 219822140], [45, 25], [64, 35], [],
    [10, 21], [57, 19], [59, 2], [23, 42], [65, 41], [], [17, 43], [72, 822652385], [71, 44], [26, 0], [],
    [33, 74877180], [84, 772557840], [75, 445184030], [9, 47], [], [], [43, 212750963], [], [62, 12], [],
    [], [74, 23], [], [], [90, 2], [67, 463703850], [49, 554640888], [94, 9], [99, 6], [77, 671733351],
    [79, 44], [], [43, 69847564], [99, 50], [69, 24], [], [79, 47617442], [46, 30], [56, 13], [], [2, 0],
    [3, 320650106], [19, 31], [83, 7], [57, 3], [89, 60], [54, 749447707], [24, 11], [78, 10], [6, 593151211],
    [], [25, 961064570], [49, 485652799], [21, 830062704], [94, 719622805], [68, 703450199],
    [39, 238437034], [20, 1], [35, 27], [58, 191824627], [28, 19], [], [58, 401387060], [], [38, 137466937],
    [], [9, 330412477], [], [40, 54], [], [53, 21], [3, 825657666], [12, 816734582], [], [], [],
    [34, 822502881], [70, 495581223], [69, 4], [29, 295320377], [], [94, 70], [59, 26], [18, 24], [], [],
    [], [5, 984876366], [1, 71991934], [], [18, 636939355], [68, 49], [9, 133410240], [], [28, 70], [],
    [36, 521269197], [64, 527091629], [], [], [1, 0], [], [62, 686767843], [86, 125861903], [], [], [],
    [27, 438729800], [], [], [45, 857929011], [10, 820171405], [2, 15], [33, 479032968], [97, 26],
    [17, 141550281], [], [], [], [25, 912823117], [29, 35], [71, 79], [11, 51], [], [57, 994998712],
    [59, 378449093], [], [32, 745288137], [], [71, 313690289], [61, 26], [], [25, 662465046], [52, 61],
    [53, 942015453], [], [], [26, 580459702], [16, 78], [], [], [], [29, 43], [35, 30], [7, 846656886],
    [84, 14], [84, 354155171], [61, 66], [], [90, 78], [36, 567537771], [60, 17], [9, 350881], [44, 93], [],
    [0, 966949296], [43, 762582754], [80, 27], [92, 851196038], [], [], [], [], [51, 452804215],
    [71, 274738701], [], [], [15, 86], [], [70, 792345901], [99, 75], [], [], [], [], [85, 121766782], [],
    [30, 42540357], [82, 2], [63, 65], [13, 29], [23, 75], [61, 757479858], [1, 508555437], [], [],
    [95, 107], [], [], [], [], [52, 344354459], [], [], [47, 474257253], [63, 71], [12, 307602128],
    [35, 219100060], [33, 53], [], [], [19, 329941232], [], [92, 409947540], [], [94, 39], [5, 790688297],
    [53, 78], [67, 3], [], [45, 952143996], [73, 236370775], [77, 76], [], [], [11, 405582955], [60, 99],
    [11, 816318374], [87, 14], [70, 99], [15, 33703248], [27, 767031994], [7, 76964999], [2, 191901526],
    [20, 72], [], [92, 508498967], [41, 793453873], [], [8, 83], [], [], [], [], [93, 132], [52, 78],
    [18, 736277534], [], [], [], [25, 652326959], [75, 388050593], [84, 53059321], [], [72, 250667802],
    [62, 116], [6, 53], [58, 73], [], [67, 727516882], [80, 53], [43, 118], [70, 105535068], [57, 142650535],
    [4, 83], [], [], [26, 13403004], [75, 994159528], [53, 55], [], [93, 121], [], [], [], [],
    [17, 27974680], [55, 111], [], [95, 341200051], [83, 129], [84, 121], [63, 999861695], [22, 645371953],
    [7, 623953990], [77, 701520196], [69, 10], [74, 230095258], [], [56, 762378760], [1, 83], [86, 96],
    [98, 107], [99, 81], [], [76, 19], [66, 405427830], [], [43, 778028372], [72, 104734660], [], [93, 23],
    [86, 41], [68, 419397969], [39, 48], [44, 110], [4, 110], [63, 597439160], [], [90, 142], [66, 4],
    [57, 915558109], [51, 73], [62, 3], [0, 435368153], [73, 44], [75, 60], [72, 673088588], [28, 18],
    [5, 149], [20, 144], [], [], [], [], [60, 652568347], [85, 527502696], [68, 59], [34, 42], [7, 11],
    [12, 566862880], [55, 146], [31, 215105426], [41, 576297192], [], [70, 275562799], [37, 338031255],
    [46, 295644839], [], [66, 313401960], [38, 48], [16, 258580881], [], [72, 54], [32, 265973286],
    [31, 942276768], [40, 58], [], [98, 188072773], [96, 409347463], [66, 134], [27, 42], [], [], [], [],
    [32, 121], [8, 51], [], [], [3, 68], [51, 64952379], [33, 142], [], [35, 16], [], [71, 710420582],
    [75, 47], [50, 121621189], [67, 799892025], [], [28, 776985559], [], [93, 85], [39, 567761212],
    [28, 170], [23, 31], [], [35, 530240351], [64, 114], [], [], [95, 130], [50, 742271491],
    [38, 651283208], [99, 74], [0, 901174916], [17, 153], [81, 116], [25, 623383514], [], [], [],
    [34, 743049524], [], [], [11, 853630238], [23, 123], [61, 116], [29, 700719216], [29, 35],
    [96, 17319705], [7, 4], [10, 42123561], [], [], [24, 166], [32, 152], [], [73, 877443846],
    [90, 784366139], [], [45, 58], [], [5, 64], [72, 118], [55, 257848404], [72, 612289440],
    [28, 946564868], [33, 842685344], [1, 998189191], [], [], [], [], [26, 20209845], [4, 157253844],
    [9, 14549778], [25, 156], [28, 59], [], [18, 41131739], [50, 89], [], [79, 273515067], [55, 121], [],
    [54, 256896405], [91, 575215359], [89, 542030058], [], [], [17, 10], [], [78, 242224317], [], [],
    [87, 102], [76, 62777609], [78, 987337385], [89, 400117667], [80, 5], [55, 191], [4, 105], [], [18, 139],
    [92, 121], [93, 86], [], [], [75, 172], [12, 352950134], [98, 87], [26, 197], [], [77, 313721442], [],
    [62, 424997231], [43, 9], [19, 62745294], [], [42, 721757929], [], [72, 168], [], [22, 79082845], [],
    [93, 3664499], [], [3, 774656945], [], [], [], [10, 203243861], [], [20, 648640731], [],
    [2, 794215922], [40, 262425180], [], [60, 448810181], [30, 195552542], [15, 999774794],
    [18, 614378887], [84, 143577499], [85, 186107480], [87, 74997295], [90, 139], [10, 64152018], [47, 194],
    [], [], [], [41, 213], [74, 27], [66, 791368310], [], [32, 38413950], [66, 608415197], [43, 578141132],
    [7, 731866352], [], [], [], [59, 79], [68, 643213013], [28, 322471778], [80, 27], [12, 41],
    [40, 355316582], [58, 179], [0, 49], [72, 252628211], [61, 167], [17, 73], [69, 172], [], [], [77, 206],
    [42, 128], [], [3, 36], [0, 219], [9, 8], [36, 124926543], [94, 63], [], [59, 119332987], [40, 201], [],
    [88, 463456775], [22, 112], [], [88, 69166460], [30, 146], [63, 421352367], [33, 84625075], [56, 132],
    [], [56, 24], [45, 646272181], [23, 701506726], [], [91, 13], [29, 198], [], [63, 103729121], [17, 8],
    [2, 82], [], [], [], [2, 276659737], [22, 157], [87, 752378494], [99, 2], [58, 157], [], [61, 227], [],
    [83, 113], [49, 104417360], [24, 946168353], [28, 191], [], [], [16, 216], [], [8, 351513530], [], [],
    [], [45, 590452610], [25, 153], [14, 546866345], [5, 71], [], [47, 669019562], [], [83, 154],
    [42, 513789203], [], [], [], [37, 810530386], [51, 58], [2, 148], [], [], [30, 66], [63, 8481294], [],
    [88, 186], [31, 981064600], [64, 204], [], [55, 68], [21, 992509250], [76, 890495891], [6, 223], [], [],
    [20, 114], [2, 60], [93, 114], [], [25, 157224763], [], [2, 190], [], [65, 169], [47, 701776461], [],
    [54, 210568836], [], [52, 975443128], [69, 115], [], [96, 112], [43, 50], [45, 241652016],
    [76, 48814496], [], [35, 254], [14, 199], [4, 218602717], [], [], [], [], [], [5, 245747894], [],
    [31, 215], [91, 147], [98, 186], [47, 260], [87, 163], [], [28, 315718667], [], [], [], [22, 965728308],
    [92, 209], [93, 425488581], [51, 63], [35, 230], [], [], [23, 165], [], [89, 161], [], [98, 68],
    [68, 119], [43, 51], [14, 111], [], [99, 537720515], [], [19, 140], [43, 74], [53, 824051972], [],
    [66, 223], [], [63, 33], [5, 126], [20, 70], [], [], [29, 937016250], [], [34, 121], [57, 12958424],
    [20, 263], [84, 104], [98, 155], [58, 226], [26, 675439498], [22, 12], [], [], [], [37, 93],
    [11, 820465700], [], [13, 41], [79, 307295296], [62, 155748259], [44, 172], [13, 227], [98, 583553419],
    [72, 187], [15, 407365022], [82, 833467373], [68, 281], [91, 172], [1, 123659873], [61, 216594909], [],
    [26, 624791326], [74, 89654232], [], [60, 246335664], [39, 915641593], [], [76, 12], [], [33, 28],
    [83, 190], [83, 279], [52, 283], [63, 259074232], [], [], [], [89, 867228964], [74, 532259650],
    [74, 223], [62, 206], [90, 267], [79, 121], [68, 360252047], [61, 283], [27, 713563330], [45, 264],
    [41, 498132922], [83, 284897999], [93, 269], [], [], [88, 211], [], [94, 265], [70, 747555287],
    [56, 178], [47, 7], [83, 166], [47, 255240941], [94, 188], [54, 495110079], [8, 221], [79, 673958746],
    [], [78, 684381441], [72, 164261897], [13, 884128619], [17, 808740070], [38, 297058807],
    [6, 339865009], [], [], [62, 82], [], [70, 201372613], [98, 600326076], [], [], [41, 262],
    [24, 789830000], [21, 544373605], [42, 22], [17, 80], [26, 58], [14, 34], [24, 670413460],
    [13, 195976184], [], [], [], [], [28, 264], [], [88, 82], [85, 120], [15, 153], [22, 88], [],
    [58, 570222955], [55, 239], [1, 996702726], [29, 981913153], [65, 89], [42, 731617634], [], [],
    [42, 49], [65, 270017686], [5, 39], [80, 885899518], [55, 292], [44, 72616836], [], [], [19, 224], [],
    [53, 52], [], [46, 145], [], [96, 172], [7, 63], [34, 666552800], [1, 303], [], [22, 170], [], [7, 208],
    [19, 36474934], [30, 244], [], [56, 209903308], [20, 391107780], [55, 197], [71, 762129208], [26, 108],
    [], [], [87, 245], [24, 15], [], [55, 367290985], [1, 174322672], [67, 286], [34, 171], [15, 307], [],
    [26, 115465211]
]
var answer: (number | null)[] = [null]
const map = new Map<number, Array<[snapId: number, value: number]>>()
const length = data[0][0]
const snap_id = ref(-1)
class SnapshotArray {
    constructor(_length: number) {
    }

    set(index: number, val: number): void {
        let arr = map.get(index) || []
        arr.push([snap_id.value + 1, val])
        map.set(index, arr)
        answer.push(null)
    }

    snap(): number {
        snap_id.value++
        answer.push(snap_id.value)
        return snap_id.value
    }

    get(index: number, snap_id: number): number {
        let ar: number[][] = map.get(index) || []
        let re = this.lowerBound(ar, snap_id + 1) - 1
        answer.push(re >= 0 ? ar[re][1] : 0)
        return re >= 0 ? ar[re][1] : 0
    }
    private lowerBound(arr: number[][], target: number): number {
        let left = 0
        let right = arr.length - 1
        while (left <= right) {
            let mid = Math.floor((left + right) / 2)
            if (arr[mid][0] >= target) right = mid - 1
            else left = mid + 1
        }
        return left
    }
}


// const method = ["SnapshotArray", "set", "snap", "set", "snap", "get", "set", "snap", "set", "get"]
// const data = [[3], [0, 5], [], [0, 6], [], [0, 0], [1, 5], [], [1, 6], [1, 1]]
const snapshotArr = new SnapshotArray(data[0][0])
const curSetArr = ref<number[]>([])
const setArr = ref<number[][]>([])
const getArr = ref<number[]>([])
const currentMethod = ref('')
function* initData(): BinaryGenerator {
    for (let i = 1; i < method.length - 1; i++) {
        let arr = data[i]
        currentMethod.value = method[i]
        if (method[i] == 'set') {
            snapshotArr.set(arr[0], arr[1])
            curSetArr.value = data[i]
            setArr.value.push(data[i])
            // yield
        } else if (method[i] == 'snap') {
            snapshotArr.snap()
            // yield
        } else if (method[i] == 'get') {
            snapshotArr.get(arr[0], arr[1])
            getArr.value = arr
            // yield
        }
    }
    // console.log(map)
    return 1
}

// snapshotArr.set(0, 5);  // 令 array[0] = 5
// snapshotArr.snap();  // 获取快照，返回 snap_id = 0
// snapshotArr.set(0, 6);
// snapshotArr.get(0, 0);
// snapshotArr.snap();

/**
 * Your SnapshotArray object will be instantiated and called as such:
 * var obj = new SnapshotArray(length)
 * obj.set(index,val)
 * var param_2 = obj.snap()
 * var param_3 = obj.get(index,snap_id)
 */
type BinaryGenerator = Generator<void, number, unknown>
const binaryGenerator: BinaryGenerator = initData()
const finished = ref(false)
function nextBinary() {
    const step = binaryGenerator.next()
    if (step.done) {
        finished.value = true
    }
}
nextBinary()
// yield* initData()
</script>
<template>
    <!-- <div>
        setArr:<br />
        {{ setArr }}
    </div> -->
    <!-- <div>
        getArr:<br />
        {{ getArr }}
    </div> -->
    <!-- <div>
        {{ map }}
    </div> -->
    <!-- {{ setArr }} -->
      {{ answer }}
    currentMethod: {{ currentMethod }}<br /><br />
    <div v-show="currentMethod == 'set'">setArr:{{ curSetArr }}<br /><br /></div>
    <div v-show="currentMethod == 'get'">getArr:{{ getArr }}:{{ snapshotArr.get(getArr[0], snap_id) || 0 }}<br /><br />
    </div>

    snap_id:{{ snap_id }}<br /><br />
    <van-button :disabled="finished" @click="nextBinary">下一步</van-button>
    <table>
        <tr>
            <th></th>
            <th v-for="index in length" :key="index" class="circle">{{ index - 1 }}</th>
        </tr>
        <tr v-for="rowIndex in snap_id + 1" :key="rowIndex">
            <td>{{ rowIndex - 1 }}</td>
            <td v-for="index in length" :key="index">
                <template v-for="(record, recordIndex) in map.get(index - 1)" :key="recordIndex">
                    <div v-if="record[0] === rowIndex - 1">{{ record[1] }}</div>
                </template>
            </td>
        </tr>
    </table>
    <div class="circle-bg">
        <div v-for="index in length">
            <div class="circle">0-{{ index }}</div>
            <template v-for="value in setArr">
                <div v-if="value[0] == index">{{ value[1] }}</div>
            </template>
        </div>
    </div>
</template>
<style>
.circle-bg {
    display: flex;
    align-items: flex-start;
    gap: .3rem;
    flex-wrap: wrap;
}

.circle-bg>div {
    text-align: center;
    width: 1.2rem;
    margin-top: .3rem;
}

.circle {
    width: .8rem;
    height: .8rem;
    line-height: .8rem;
    text-align: center;
    border-radius: 50%;
    border: 1px solid #333;
    flex-shrink: 0;
    margin: 0 auto;
}

table {
    border-collapse: collapse;
}

th,
td {
    border: 1px solid;
}
</style>
