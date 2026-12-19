const n=String.raw`
title: Thực hành: Đo tần số của sóng âm
# I
@TH Trong thí nghiệm đo tần số âm, nếu gõ âm thoa mạnh hơn mà giữ nguyên vị trí các núm của dao động kí thì trên màn hình
*A. biên độ tín hiệu tăng, còn số ô ngang ứng với một chu kì không đổi.
B. số ô ngang ứng với một chu kì giảm vì âm to hơn.
C. số ô ngang ứng với một chu kì tăng vì âm to hơn.
D. tín hiệu không thay đổi.
> Gõ mạnh làm âm to hơn (biên độ lớn hơn) nhưng tần số âm thoa không đổi.

@TH Trong thí nghiệm đo tần số âm, tín hiệu được đưa vào dao động kí điện tử là
*A. điện áp do micro tạo ra, biến thiên cùng tần số với âm.
B. cường độ âm tại vị trí đặt micro.
C. áp suất không khí tác dụng trực tiếp lên màn hình.
D. điện áp có tần số gấp đôi tần số âm.
> Micro biến dao động âm thành dao động điện cùng tần số.

@VD Một học sinh thấy tín hiệu trên màn hình dao động kí có quá nhiều chu kì sát nhau, khó đọc số ô của một chu kì. Để đọc chính xác hơn, học sinh nên
A. tăng giá trị của núm TIME/DIV.
B. tăng giá trị của núm VOLTS/DIV.
C. đặt micro xa âm thoa hơn.
*D. giảm giá trị của núm TIME/DIV.
> Mỗi ô ứng với thời gian ngắn hơn nên một chu kì trải dài trên nhiều ô hơn.

@TH Khi vặn núm VOLTS/DIV của dao động kí sang giá trị khác, kết quả đo tần số âm
A. tăng.
B. giảm.
*C. không đổi vì núm này chỉ thay đổi thang chia theo phương đứng.
D. thay đổi tùy theo âm cần đo.
> VOLTS/DIV chỉ đổi số vôn ứng với mỗi ô đứng; chu kì đọc theo trục thời gian không đổi.

@VD Núm TIME/DIV đặt ở 0,5 ms. Một chu kì của tín hiệu chiếm 4 ô theo phương ngang. Tần số âm là
*A. 500 Hz.
B. 2000 Hz.
C. 250 Hz.
D. 125 Hz.
> $T = 4\cdot 0{,}5 = 2$ ms.

@VD Núm TIME/DIV đặt ở 1 ms. Ba chu kì của tín hiệu chiếm 8 ô theo phương ngang. Tần số âm là
A. 125 Hz.
B. 2667 Hz.
C. 267 Hz.
*D. 375 Hz.
> $T = \dfrac{8}{3}$ ms.

@VD Một âm thoa có tần số 440 Hz. Núm TIME/DIV đặt ở 0,5 ms. Một chu kì của tín hiệu chiếm khoảng
A. 2,3 ô.
*B. 4,5 ô.
C. 9,1 ô.
D. 0,9 ô.
> $T = \dfrac{1}{440} \approx 2{,}27$ ms, chia cho 0,5 ms.

@VD Để giảm sai số khi đo chu kì trên màn hình dao động kí, nên
*A. đo khoảng thời gian của nhiều chu kì rồi chia cho số chu kì.
B. tăng biên độ của tín hiệu.
C. đặt micro thật xa nguồn âm.
D. đo độ dài của nửa chu kì rồi nhân đôi.
> Sai số đọc ở hai đầu được chia cho số chu kì.

@VD Hình bên là đồ thị tín hiệu âm hiển thị trên dao động kí (thời gian tính bằng ms). Tần số âm là
fig: graph | t (ms) | u (V) | 0,10,2.5 | -2,2,1 | 0,2 0.1562,1.848 0.3125,1.414 0.4688,0.765 0.625,0 0.7812,-0.765 0.9375,-1.414 1.0938,-1.848 1.25,-2 1.4062,-1.848 1.5625,-1.414 1.7188,-0.765 1.875,0 2.0312,0.765 2.1875,1.414 2.3438,1.848 2.5,2 2.6562,1.848 2.8125,1.414 2.9688,0.765 3.125,0 3.2812,-0.765 3.4375,-1.414 3.5938,-1.848 3.75,-2 3.9062,-1.848 4.0625,-1.414 4.2188,-0.765 4.375,0 4.5312,0.765 4.6875,1.414 4.8438,1.848 5,2 5.1562,1.848 5.3125,1.414 5.4688,0.765 5.625,0 5.7812,-0.765 5.9375,-1.414 6.0938,-1.848 6.25,-2 6.4062,-1.848 6.5625,-1.414 6.7188,-0.765 6.875,0 7.0312,0.765 7.1875,1.414 7.3438,1.848 7.5,2 7.6562,1.848 7.8125,1.414 7.9688,0.765 8.125,0 8.2812,-0.765 8.4375,-1.414 8.5938,-1.848 8.75,-2 8.9062,-1.848 9.0625,-1.414 9.2188,-0.765 9.375,0 9.5312,0.765 9.6875,1.414 9.8438,1.848 10,2
A. 2,5 Hz.
B. 250 Hz.
C. 4 Hz.
*D. 400 Hz.
> $T = 2{,}5$ ms.

@VD Kết quả 5 lần đo tần số của một âm thoa được ghi trong bảng. Giá trị trung bình của tần số là
| Lần đo | 1 | 2 | 3 | 4 | 5 |
| f (Hz) | 438 | 442 | 440 | 441 | 439 |
A. 438 Hz.
*B. 440 Hz.
C. 441 Hz.
D. 442 Hz.
> $\dfrac{2200}{5}$.

@VD Với số liệu ở câu trên, sai số tuyệt đối trung bình của phép đo tần số là
A. 0,4 Hz.
*B. 1,2 Hz.
C. 2 Hz.
D. 6 Hz.
> $\dfrac{2 + 2 + 0 + 1 + 1}{5}$.

@VD Với số liệu ở câu trên, sai số tỉ đối của phép đo tần số xấp xỉ
*A. 0,27%.
B. 0,45%.
C. 2,7%.
D. 1,2%.
> $\dfrac{1{,}2}{440}$.

@VD Khi tăng giá trị của núm TIME/DIV lên gấp đôi mà không đổi âm cần đo, số ô theo phương ngang mà một chu kì chiếm
A. không đổi.
B. tăng gấp đôi.
*C. giảm một nửa.
D. giảm 4 lần.
> Mỗi ô ứng với thời gian gấp đôi.

@VDC Hai âm thoa được đo lần lượt với cùng giá trị TIME/DIV 0,5 ms. Một chu kì của âm thứ nhất chiếm 4 ô, của âm thứ hai chiếm 5 ô. Hiệu tần số của hai âm là
A. 50 Hz.
B. 1 Hz.
C. 200 Hz.
*D. 100 Hz.
> $f_1 = \dfrac{1}{2\text{ ms}} = 500$ Hz, $f_2 = \dfrac{1}{2{,}5\text{ ms}} = 400$ Hz.

@VDC Một âm thoa có ghi tần số 512 Hz. Khi đo với TIME/DIV 0,5 ms, một chu kì chiếm 3,9 ô. Độ chênh lệch giữa tần số đo được và tần số ghi trên âm thoa xấp xỉ
A. 1,6%.
B. 0,8%.
*C. 0,16%.
D. 2,5%.
> $f = \dfrac{1}{1{,}95\text{ ms}} \approx 512{,}8$ Hz; $\dfrac{0{,}8}{512}$.

@VDC Với TIME/DIV 0,2 ms, 5 chu kì của tín hiệu chiếm 20 ô. Mỗi đầu đọc có sai số 0,1 ô. Sai số tuyệt đối của tần số đo được là
A. 25 Hz.
*B. 12,5 Hz.
C. 1,25 Hz.
D. 6,25 Hz.
> $T = \dfrac{20\cdot 0{,}2}{5} = 0{,}8$ ms, $f = 1250$ Hz. $\dfrac{\Delta T}{T} = \dfrac{0{,}2}{20} = 1\%$ nên $\Delta f = 1\%\cdot 1250$.

@VDC Màn hình dao động kí có 10 ô theo phương ngang, TIME/DIV đặt ở 0,25 ms. Trên toàn màn hình thấy đúng 4 chu kì của tín hiệu. Tần số âm là
A. 625 Hz.
B. 400 Hz.
*C. 1600 Hz.
D. 160 Hz.
> 10 ô ứng với 2,5 ms chứa 4 chu kì: $T = 0{,}625$ ms.

@VDC Hai micro đặt cách nhau 17 cm trên cùng phương truyền của một âm có tần số 500 Hz. Trên dao động kí, tín hiệu từ micro xa nguồn trễ hơn tín hiệu từ micro gần nguồn 0,5 ms (khoảng trễ nhỏ hơn một chu kì). Tốc độ truyền âm là
A. 170 m/s.
B. 85 m/s.
*C. 340 m/s.
D. 680 m/s.
> $v = \dfrac{0{,}17}{0{,}5\cdot 10^{-3}}$.

# II
@ Đo tần số âm của một âm thoa bằng dao động kí điện tử với TIME/DIV đặt ở 0,5 ms. Trên màn hình, 4 chu kì của tín hiệu chiếm 9 ô.
a) TH S Trục thẳng đứng của màn hình biểu diễn thời gian.
> Núm TIME/DIV đặt thang thời gian cho trục nằm ngang; trục thẳng đứng biểu diễn điện áp của tín hiệu.
b) VD Đ Chu kì của âm là 1,125 ms.
> $\dfrac{9\cdot 0{,}5}{4}$.
c) VD S Tần số của âm xấp xỉ 1125 Hz.
> $f = \dfrac{1}{1{,}125\text{ ms}} \approx 889$ Hz.
d) VDC Đ Nếu chuyển TIME/DIV sang 1 ms thì 4 chu kì chiếm 4,5 ô.
> Thời gian không đổi, mỗi ô dài gấp đôi.

@ Kết quả đo chu kì của một âm được ghi trong bảng.
| Lần đo | 1 | 2 | 3 | 4 |
| T (ms) | 2,52 | 2,48 | 2,50 | 2,50 |
a) TH Đ Giá trị trung bình của chu kì là 2,50 ms.
> $\dfrac{10}{4}$.
b) VD S Tần số trung bình của âm là 2,5 kHz.
> $f = \dfrac{1}{2{,}50\cdot 10^{-3}} = 400$ Hz; 2,5 là số đo chu kì tính bằng ms.
c) VD S Sai số tuyệt đối trung bình của chu kì là 0,02 ms.
> $\dfrac{0{,}02 + 0{,}02 + 0 + 0}{4} = 0{,}01$ ms.
d) VDC Đ Sai số tỉ đối của tần số là 0,4%.
> $\dfrac{\Delta f}{f} = \dfrac{\Delta T}{T} = \dfrac{0{,}01}{2{,}5}$.

@ Hình bên là tín hiệu âm hiển thị trên dao động kí, thời gian tính bằng ms.
fig: graph | t (ms) | u (V) | 0,4,0.5 | -2,2,1 | 0,2 0.0833,1.932 0.1667,1.732 0.25,1.414 0.3333,1 0.4167,0.518 0.5,0 0.5833,-0.518 0.6667,-1 0.75,-1.414 0.8333,-1.732 0.9167,-1.932 1,-2 1.0833,-1.932 1.1667,-1.732 1.25,-1.414 1.3333,-1 1.4167,-0.518 1.5,0 1.5833,0.518 1.6667,1 1.75,1.414 1.8333,1.732 1.9167,1.932 2,2 2.0833,1.932 2.1667,1.732 2.25,1.414 2.3333,1 2.4167,0.518 2.5,0 2.5833,-0.518 2.6667,-1 2.75,-1.414 2.8333,-1.732 2.9167,-1.932 3,-2 3.0833,-1.932 3.1667,-1.732 3.25,-1.414 3.3333,-1 3.4167,-0.518 3.5,0 3.5833,0.518 3.6667,1 3.75,1.414 3.8333,1.732 3.9167,1.932 4,2
a) TH Đ Tín hiệu biến thiên điều hòa theo thời gian.
> Đồ thị dạng hình sin.
b) VD Đ Chu kì của âm là 2 ms.
> Hai đỉnh liên tiếp cách nhau 2 ms.
c) VD S Tần số của âm là 200 Hz.
> $f = \dfrac{1}{2\text{ ms}} = 500$ Hz.
d) VDC S Nếu tốc độ âm trong không khí là 340 m/s thì bước sóng của âm này là 0,17 m.
> $\lambda = \dfrac{340}{500} = 0{,}68$ m.

@ Hai micro đặt cách nhau 34 cm trên cùng phương truyền của một âm có tần số 1000 Hz, tốc độ âm 340 m/s. Tín hiệu hai micro được đưa vào hai kênh của dao động kí.
a) TH Đ Âm truyền từ micro thứ nhất đến micro thứ hai mất 1 ms.
> $\dfrac{0{,}34}{340}$.
b) VD Đ Bước sóng của âm là 34 cm.
> $\dfrac{340}{1000}$.
c) VD S Hai tín hiệu trên màn hình dao động ngược pha.
> Hai micro cách nhau đúng một bước sóng nên hai tín hiệu cùng pha.
d) VDC Đ Nếu dịch micro thứ hai ra xa thêm 17 cm thì hai tín hiệu ngược pha.
> Khoảng cách thành $1{,}5\lambda$.

# III
@VD Với TIME/DIV đặt ở 0,2 ms, một chu kì của tín hiệu chiếm 5 ô. Tần số âm là bao nhiêu Hz?
= 1000 Hz
> $T = 1$ ms.

@VD Với TIME/DIV đặt ở 1 ms, 6 chu kì của tín hiệu chiếm 15 ô. Tần số âm là bao nhiêu Hz?
= 400 Hz
> $T = 2{,}5$ ms.

@VD Một âm có tần số đo được là 256 Hz truyền trong không khí với tốc độ 340 m/s. Bước sóng của âm là bao nhiêu mét (làm tròn đến hai chữ số thập phân)?
= 1,33 m
> $\dfrac{340}{256}$.

@VDC Năm lần đo tần số một âm cho kết quả 498 Hz, 502 Hz, 501 Hz, 499 Hz, 500 Hz. Sai số tuyệt đối trung bình của phép đo là bao nhiêu Hz?
= 1,2 Hz
> Trung bình 500 Hz; $\dfrac{2 + 2 + 1 + 1 + 0}{5}$.

@VDC Với TIME/DIV đặt ở 0,5 ms, 3 chu kì của tín hiệu chiếm 8 ô; sai số khi đọc tổng cộng là 0,2 ô. Sai số tỉ đối của tần số đo được là bao nhiêu phần trăm?
= 2,5 %
> $\dfrac{\Delta f}{f} = \dfrac{\Delta T}{T} = \dfrac{0{,}2}{8}$.

@VDC Hai micro đặt trên cùng phương truyền âm. Khi khoảng cách giữa chúng là 8,5 cm thì tín hiệu micro xa trễ hơn tín hiệu micro gần 0,25 ms. Tốc độ truyền âm là bao nhiêu m/s?
= 340 m/s
> $\dfrac{0{,}085}{0{,}25\cdot 10^{-3}}$.
`;export{n as default};
