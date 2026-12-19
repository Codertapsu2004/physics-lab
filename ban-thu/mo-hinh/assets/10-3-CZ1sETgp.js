const n=String.raw`
title: Thực hành tính sai số trong phép đo. Ghi kết quả đo
# I
@TH Một học sinh đo chiều dài bằng một thước nhựa đã mòn mất đoạn đầu, vạch 0 không còn và mép thước trùng với vạch 1 mm. Bạn đặt một đầu vật trùng mép thước rồi đọc số chỉ ở đầu kia. Kết quả đo
A. lúc lớn hơn, lúc nhỏ hơn giá trị thật; đây là sai số ngẫu nhiên.
*B. luôn lớn hơn giá trị thật 1 mm; đây là sai số hệ thống.
C. luôn nhỏ hơn giá trị thật 1 mm; đây là sai số hệ thống.
D. luôn lớn hơn giá trị thật 1 mm; đây là sai số ngẫu nhiên và giảm được khi đo nhiều lần.
> Mép thước ứng với vạch 1 mm nên số đọc luôn thừa 1 mm ở mọi lần đo, cùng một chiều: đó là sai số hệ thống, đo nhiều lần không khử được mà phải trừ đi 1 mm.

@TH Phát biểu nào sau đây đúng?
A. Đo nhiều lần rồi lấy giá trị trung bình sẽ loại bỏ được sai số hệ thống.
B. Dụng cụ đo hiện số không có sai số dụng cụ.
C. Sai số tỉ đối càng lớn thì phép đo càng chính xác.
*D. Sai số ngẫu nhiên giảm được khi đo nhiều lần rồi lấy giá trị trung bình nhưng không loại bỏ được hoàn toàn.
> Sai số hệ thống lệch về một phía nên lấy trung bình không khử được. Dụng cụ hiện số vẫn có sai số (thường lấy bằng một đơn vị của chữ số cuối). Sai số tỉ đối càng nhỏ thì phép đo càng chính xác.

@TH Kết quả cân một vật được ghi là $m = 250 \pm 2$ g. Phát biểu nào sau đây đúng?
A. Sai số tỉ đối của phép cân là 2%.
B. Khối lượng thật của vật chắc chắn bằng 250 g.
*C. Khối lượng thật của vật nằm trong khoảng từ 248 g đến 252 g, sai số tỉ đối là 0,8%.
D. Khối lượng thật của vật nằm ngoài khoảng từ 248 g đến 252 g.
> $\delta m = \dfrac{2}{250} \cdot 100\% = 0{,}8\%$. Kết quả đo cho biết khoảng chứa giá trị thật, không cho giá trị thật chính xác.

@TH Trong thí nghiệm xác định tốc độ của viên bi bằng đồng hồ đo thời gian hiện số nối với hai cổng quang điện đặt cách nhau một đoạn đã biết, đại lượng nào được đo trực tiếp bằng đồng hồ?
*A. Khoảng thời gian viên bi đi từ cổng quang thứ nhất đến cổng quang thứ hai.
B. Tốc độ trung bình của viên bi giữa hai cổng.
C. Gia tốc của viên bi.
D. Quãng đường viên bi đi được giữa hai cổng.
> Đồng hồ chỉ đo thời gian. Tốc độ và gia tốc phải tính qua công thức nên là phép đo gián tiếp; quãng đường đo bằng thước.

@VD Đo chiều dài một cây bút 5 lần bằng thước có độ chia nhỏ nhất 1 mm được: 14,2 cm; 14,4 cm; 14,3 cm; 14,1 cm; 14,5 cm. Giá trị trung bình của chiều dài là
A. 14,2 cm.
B. 14,4 cm.
*C. 14,3 cm.
D. 14,5 cm.
> $\dfrac{71{,}5}{5} = 14{,}3$ cm.

@VD Số chữ số có nghĩa của số 0,0250 là
A. 2.
B. 4.
C. 5.
*D. 3.
> Các số 0 ở bên trái không phải chữ số có nghĩa; số 0 cuối cùng sau chữ số khác 0 là chữ số có nghĩa: 2, 5, 0.

@VD Đại lượng $F = X + Y$ với $X = 12{,}0 \pm 0{,}2$ cm và $Y = 5{,}0 \pm 0{,}1$ cm. Kết quả đo $F$ là
A. $F = 17{,}0 \pm 0{,}1$ cm.
*B. $F = 17{,}0 \pm 0{,}3$ cm.
C. $F = 17{,}0 \pm 0{,}02$ cm.
D. $F = 17{,}0 \pm 0{,}2$ cm.
> Sai số tuyệt đối của tổng bằng tổng các sai số tuyệt đối: $0{,}2 + 0{,}1 = 0{,}3$ cm.

@VD Diện tích hình chữ nhật $S = ab$ với $a = 20{,}0 \pm 0{,}2$ cm và $b = 10{,}0 \pm 0{,}2$ cm. Sai số tỉ đối của $S$ là
*A. 3%.
B. 2%.
C. 1%.
D. 0,4%.
> $\delta S = \delta a + \delta b = 1\% + 2\% = 3\%$.

@VD Một học sinh đo kích thước một viên gạch: $a = 20{,}0 \pm 0{,}2$ cm, $b = 10{,}0 \pm 0{,}1$ cm, $c = 4{,}0 \pm 0{,}2$ cm. Sai số tỉ đối của thể tích viên gạch là
A. 5%.
B. 2,5%.
C. 0,5%.
*D. 7%.
> $\delta V = \dfrac{0{,}2}{20} + \dfrac{0{,}1}{10} + \dfrac{0{,}2}{4} = 1\% + 1\% + 5\% = 7\%$.

@VD Thể tích viên bi tính theo $V = \dfrac{\pi d^3}{6}$. Nếu sai số tỉ đối của phép đo đường kính là 0,4% (bỏ qua sai số của $\pi$) thì sai số tỉ đối của $V$ là
*A. 1,2%.
B. 0,8%.
C. 0,4%.
D. 6,4%.
> $\delta V = 3\delta d = 1{,}2\%$.

@VD Cách ghi kết quả đo nào sau đây là đúng?
A. $l = 20{,}35 \pm 0{,}2$ cm.
*B. $l = 20{,}3 \pm 0{,}2$ cm.
C. $l = 20 \pm 0{,}2$ cm.
D. $l = 20{,}3 \pm 0{,}25$ cm.
> Giá trị đo và sai số tuyệt đối phải có cùng số chữ số sau dấu phẩy, sai số thường làm tròn đến 1 chữ số có nghĩa.

@VD Một cân đồng hồ khi chưa đặt vật đã chỉ 0,2 kg. Đặt một bao gạo lên, cân chỉ 10,4 kg. Khối lượng thật của bao gạo và loại sai số mắc phải là
A. 10,6 kg; sai số ngẫu nhiên.
*B. 10,2 kg; sai số hệ thống.
C. 10,4 kg; sai số hệ thống.
D. 10,2 kg; sai số ngẫu nhiên.
> Kim lệch 0,2 kg ở mọi lần cân nên là sai số hệ thống; khối lượng thật $10{,}4 - 0{,}2 = 10{,}2$ kg.

@VD Hai phép đo: $l_1 = 10{,}0 \pm 0{,}1$ cm và $l_2 = 100{,}0 \pm 0{,}5$ cm. Kết luận đúng là
A. phép đo $l_1$ chính xác hơn vì sai số tuyệt đối nhỏ hơn.
B. hai phép đo chính xác như nhau.
*C. phép đo $l_2$ chính xác hơn vì sai số tỉ đối nhỏ hơn.
D. không thể so sánh vì hai chiều dài khác nhau.
> $\delta l_1 = 1\%$, $\delta l_2 = 0{,}5\%$. Độ chính xác được so sánh bằng sai số tỉ đối.

@VDC Đo chu kì con lắc bằng cách bấm đồng hồ cho 20 dao động, được $t = 30{,}4 \pm 0{,}2$ s. Chu kì con lắc là
*A. $T = 1{,}52 \pm 0{,}01$ s.
B. $T = 1{,}52 \pm 0{,}2$ s.
C. $T = 1{,}5 \pm 0{,}01$ s.
D. $T = 1{,}52 \pm 0{,}1$ s.
> $T = \dfrac{t}{20} = 1{,}52$ s, $\Delta T = \dfrac{0{,}2}{20} = 0{,}01$ s. Sai số tỉ đối giữ nguyên 0,66%, nhỏ hơn nhiều so với bấm một dao động.

@VDC Gia tốc rơi tự do tính từ con lắc đơn theo $g = \dfrac{4\pi^2 l}{T^2}$, với $l = 1{,}000 \pm 0{,}001$ m và $T = 2{,}00 \pm 0{,}01$ s. Bỏ qua sai số của $\pi$, sai số tỉ đối của $g$ là
A. 0,6%.
B. 2,1%.
C. 0,2%.
*D. 1,1%.
> $\delta g = \delta l + 2\delta T = 0{,}1\% + 2 \cdot 0{,}5\% = 1{,}1\%$.

@VDC Để đo bề dày một tờ giấy, một bạn đo bề dày của 200 tờ giống nhau xếp chồng được $2{,}0 \pm 0{,}1$ cm. Bề dày một tờ giấy là
A. $0{,}10 \pm 0{,}1$ mm.
B. $0{,}01 \pm 0{,}0005$ mm.
*C. $0{,}100 \pm 0{,}005$ mm.
D. $1{,}0 \pm 0{,}5$ mm.
> $\dfrac{20 \text{ mm}}{200} = 0{,}100$ mm, sai số $\dfrac{1 \text{ mm}}{200} = 0{,}005$ mm. Đo một tờ trực tiếp bằng thước thì sai số lớn hơn chính bề dày.

@VDC Đo độ cao của mép bàn là $h_2 = 82{,}0 \pm 0{,}1$ cm và độ cao một bậc thềm là $h_1 = 80{,}0 \pm 0{,}1$ cm (cùng mốc mặt sàn). Hiệu $h = h_2 - h_1$ có sai số tỉ đối là
A. 0,25%.
B. 0,1%.
C. 5%.
*D. 10%.
> $h = 2{,}0$ cm, $\Delta h = 0{,}1 + 0{,}1 = 0{,}2$ cm, $\delta h = 10\%$. Hiệu của hai số gần bằng nhau có sai số tỉ đối rất lớn.

@VDC Một tấm bìa có kích thước đo được 2,5 cm và 3,24 cm. Diện tích tấm bìa viết với số chữ số có nghĩa hợp lí là
*A. 8,1 cm².
B. 8,10 cm².
C. 8,100 cm².
D. 8 cm².
> $2{,}5 \cdot 3{,}24 = 8{,}1$. Kết quả của phép nhân lấy số chữ số có nghĩa bằng thừa số có ít chữ số có nghĩa nhất (2 chữ số).

# II
@ Dùng thước kẹp có độ chia nhỏ nhất 0,02 mm đo đường kính một viên bi 5 lần. Lấy sai số dụng cụ bằng độ chia nhỏ nhất.
| Lần | 1 | 2 | 3 | 4 | 5 |
| d (mm) | 12,34 | 12,36 | 12,32 | 12,38 | 12,30 |
a) TH S Đây là phép đo gián tiếp.
> Đường kính đọc ngay trên thước kẹp nên là phép đo trực tiếp.
b) VD Đ Giá trị trung bình của đường kính là 12,34 mm.
> $\dfrac{61{,}70}{5} = 12{,}34$ mm.
c) VD S Sai số tuyệt đối của phép đo đường kính là 0,02 mm.
> Sai số ngẫu nhiên trung bình $\dfrac{0 + 0{,}02 + 0{,}02 + 0{,}04 + 0{,}04}{5} = 0{,}024$ mm, cộng sai số dụng cụ 0,02 mm được khoảng 0,04 mm.
d) VDC Đ Sai số tỉ đối của thể tích viên bi tính từ phép đo này khoảng 1,1%.
> $\delta d = \dfrac{0{,}044}{12{,}34} \approx 0{,}36\%$, $\delta V = 3\delta d \approx 1{,}1\%$.

@ Để đo chu kì con lắc, một bạn đo thời gian 10 dao động toàn phần, 5 lần, bằng đồng hồ có độ chia nhỏ nhất 0,1 s (lấy sai số dụng cụ bằng độ chia nhỏ nhất):
| Lần | 1 | 2 | 3 | 4 | 5 |
| t (s) | 15,2 | 15,4 | 15,3 | 15,1 | 15,5 |
a) TH Đ Đo thời gian 10 dao động thay vì 1 dao động giúp giảm sai số tỉ đối do thời gian phản ứng khi bấm đồng hồ.
> Sai số phản ứng gần như không đổi trong khi khoảng thời gian đo dài gấp 10.
b) VD Đ Thời gian trung bình của 10 dao động là 15,3 s.
> $\dfrac{76{,}5}{5} = 15{,}3$ s.
c) VD Đ Chu kì trung bình của con lắc là 1,53 s.
> $\dfrac{15{,}3}{10} = 1{,}53$ s.
d) VDC S Kết quả đo chu kì là $T = 1{,}53 \pm 0{,}2$ s.
> $\Delta t = 0{,}12 + 0{,}1 \approx 0{,}2$ s cho 10 dao động, nên $\Delta T = 0{,}02$ s: $T = 1{,}53 \pm 0{,}02$ s.

@ Một cân đồng hồ, khi chưa đặt vật kim đã chỉ 0,2 kg. Một bạn cân bao gạo thấy cân chỉ 10,4 kg, cân bao đường thấy cân chỉ 5,2 kg.
a) TH Đ Sai số do kim cân lệch khỏi vạch 0 là sai số hệ thống.
> Lệch cùng một lượng, cùng chiều ở mọi lần cân.
b) VD S Khối lượng thật của bao gạo là 10,6 kg.
> Kim đã lệch lên 0,2 kg khi chưa có vật, nên phải trừ đi: $10{,}4 - 0{,}2 = 10{,}2$ kg.
c) VD S Cân bao gạo nhiều lần rồi lấy trung bình sẽ loại bỏ được sai số này.
> Lấy trung bình không loại được sai số hệ thống; phải chỉnh kim về 0 hoặc trừ đi độ lệch.
d) VDC S Nếu đặt cả hai bao lên cân cùng lúc thì cân chỉ 15,6 kg.
> Khối lượng thật $10{,}2 + 5{,}0 = 15{,}2$ kg, cân chỉ $15{,}2 + 0{,}2 = 15{,}4$ kg. Cộng hai số chỉ là tính độ lệch hai lần.

@ Đo ba cạnh của một khối hộp chữ nhật: $a = 10{,}0 \pm 0{,}1$ cm, $b = 5{,}0 \pm 0{,}1$ cm, $c = 2{,}0 \pm 0{,}1$ cm.
a) TH Đ Phép đo thể tích khối hộp là phép đo gián tiếp.
> Thể tích tính từ ba cạnh đo trực tiếp.
b) VD Đ Thể tích khối hộp là 100 cm³.
> $10{,}0 \cdot 5{,}0 \cdot 2{,}0 = 100$ cm³.
c) VD Đ Sai số tỉ đối của thể tích là 8%.
> $1\% + 2\% + 5\% = 8\%$.
d) VDC S Kết quả được viết đúng là $V = 100{,}0 \pm 8$ cm³.
> $\Delta V = 8$ cm³ nên viết $V = 100 \pm 8$ cm³; giá trị không được có nhiều chữ số sau dấu phẩy hơn sai số.

# III
@VD Số 0,04050 có bao nhiêu chữ số có nghĩa?
= 4
> Các chữ số có nghĩa là 4, 0, 5, 0.

@VD Đo chiều dài 5 lần được: 20,2 cm; 20,4 cm; 20,3 cm; 20,1 cm; 20,5 cm, bằng thước có độ chia nhỏ nhất 1 mm, lấy sai số dụng cụ bằng nửa độ chia nhỏ nhất. Sai số tuyệt đối của phép đo là bao nhiêu cm? (Làm tròn đến hai chữ số sau dấu phẩy.)
= 0,17 cm
> Sai số ngẫu nhiên trung bình 0,12 cm, cộng 0,05 cm được 0,17 cm.

@VD Đo $l = 1{,}000 \pm 0{,}001$ m và $T = 2{,}00 \pm 0{,}01$ s, rồi tính $g = \dfrac{4\pi^2 l}{T^2}$. Bỏ qua sai số của $\pi$, sai số tỉ đối của $g$ là bao nhiêu phần trăm?
= 1,1 %
> $0{,}1\% + 2 \cdot 0{,}5\% = 1{,}1\%$.

@VDC Bề dày của 200 tờ giấy giống nhau xếp chồng đo được là $2{,}0 \pm 0{,}1$ cm. Bề dày của một tờ giấy là bao nhiêu milimét?
= 0,1 mm
> $\dfrac{20 \text{ mm}}{200} = 0{,}10$ mm.

@VDC Đo $h_2 = 82{,}0 \pm 0{,}1$ cm và $h_1 = 80{,}0 \pm 0{,}1$ cm. Sai số tỉ đối của hiệu $h_2 - h_1$ là bao nhiêu phần trăm?
= 10 %
> $\dfrac{0{,}2}{2{,}0} = 10\%$.

@VDC Đường kính một đĩa tròn đo được là $20{,}0 \pm 0{,}1$ cm. Bỏ qua sai số của $\pi$, sai số tỉ đối của diện tích đĩa là bao nhiêu phần trăm?
= 1 %
> $S = \dfrac{\pi d^2}{4}$ nên $\delta S = 2\delta d = 2 \cdot 0{,}5\% = 1\%$.
`;export{n as default};
