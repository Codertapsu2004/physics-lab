const n=String.raw`
title: Thực hành: Đo suất điện động và điện trở trong của pin điện hóa
# I
@TH Phương án đo suất điện động và điện trở trong của pin bằng vôn kế và ampe kế dựa trên hệ thức
*A. $U = \mathscr{E} - Ir$, với các cặp giá trị $U$, $I$ đo đồng thời ở nhiều giá trị của biến trở.
B. $U = IR_0$, với $R_0$ là điện trở bảo vệ.
C. $\mathscr{E} = IR$, với $R$ là điện trở của biến trở.
D. $P = UI$, với $P$ là công suất của pin.
> Mỗi vị trí biến trở cho một điểm $(I; U)$ trên đường thẳng $U = \mathscr{E} - Ir$.

@TH Trên đồ thị hiệu điện thế $U$ giữa hai cực pin theo cường độ dòng điện $I$, độ lớn hệ số góc của đường thẳng bằng
A. suất điện động của pin.
B. điện trở của mạch ngoài.
*C. điện trở trong của pin.
D. cường độ dòng đoản mạch.
> $U = \mathscr{E} - rI$: hệ số góc là $-r$.

@TH Không nên xác định điện trở trong bằng cách nối tắt hai cực pin qua ampe kế để đo dòng đoản mạch vì
A. ampe kế không đo được dòng điện một chiều.
*B. dòng điện rất lớn có thể làm hỏng ampe kế và pin, đồng thời làm pin nóng lên khiến điện trở trong thay đổi.
C. dòng đoản mạch luôn bằng 0.
D. suất điện động của pin tăng mạnh khi đoản mạch.
> Vì vậy cần điện trở bảo vệ và chỉ ngoại suy dòng đoản mạch từ đồ thị.

@TH Đo hai pin có cùng suất điện động. Trên cùng một hệ trục $U$ theo $I$, đường biểu diễn của pin có điện trở trong lớn hơn
A. nằm ngang.
*B. dốc xuống nhanh hơn.
C. cắt trục $U$ ở điểm cao hơn.
D. đi lên khi $I$ tăng.
> Hai đường xuất phát cùng một điểm trên trục $U$; pin có $r$ lớn hơn thì $U$ giảm nhanh hơn khi $I$ tăng.

@VD Hai lần đo cho kết quả: $I_1 = 0{,}2$ A, $U_1 = 1{,}4$ V và $I_2 = 0{,}6$ A, $U_2 = 1{,}2$ V. Suất điện động và điện trở trong của pin là
A. 1,6 V và 0,5 Ω.
B. 1,4 V và 0,5 Ω.
C. 1,5 V và 2 Ω.
*D. 1,5 V và 0,5 Ω.
> $r = \dfrac{1{,}4 - 1{,}2}{0{,}6 - 0{,}2}$, $\mathscr{E} = 1{,}4 + 0{,}2\cdot 0{,}5$.

@VD Đồ thị U theo I đo được của một pin như hình. Ngoại suy đường thẳng, cường độ dòng đoản mạch của pin là
fig: graph | I (A) | U (V) | 0,1,0.2 | 0,1.6,0.4 | 0,1.5 1,1
*A. 3 A.
B. 1 A.
C. 1,5 A.
D. 0,5 A.
> $\mathscr{E} = 1{,}5$ V, $r = 0{,}5$ Ω, $I = \dfrac{\mathscr{E}}{r}$.

@VD Khi tiến hành thí nghiệm, chỉ nên đóng công tắc trong lúc đọc số liệu vì
A. vôn kế chỉ hoạt động trong thời gian ngắn.
B. dòng điện sẽ đổi chiều nếu đóng lâu.
C. biến trở sẽ tăng giá trị khi đóng lâu.
*D. để pin không bị nóng và tiêu hao, làm điện trở trong thay đổi.
> Giữ các đại lượng của pin ổn định trong suốt phép đo.

@VD Trong mạch đo, khi tăng giá trị biến trở thì
*A. số chỉ ampe kế giảm, số chỉ vôn kế tăng.
B. cả hai số chỉ đều tăng.
C. cả hai số chỉ đều giảm.
D. số chỉ ampe kế tăng, số chỉ vôn kế giảm.
> I giảm nên $U = \mathscr{E} - Ir$ tăng.

@VD Pin có suất điện động 1,5 V, điện trở trong 0,5 Ω, mắc nối tiếp với $R_0 = 2$ Ω và biến trở đang ở 3 Ω. Vôn kế lí tưởng mắc ở hai cực pin chỉ
A. 1,5 V.
*B. 1,36 V.
C. 0,82 V.
D. 1,23 V.
> $I = \dfrac{1{,}5}{5{,}5} \approx 0{,}273$ A, $U = 1{,}5 - 0{,}273\cdot 0{,}5$.

@VD Mắc vôn kế có điện trở rất lớn vào hai cực một pin khi mạch ngoài để hở, số chỉ của vôn kế
*A. gần bằng suất điện động vì dòng qua vôn kế rất nhỏ.
B. bằng 0.
C. bằng độ giảm thế trên điện trở trong.
D. lớn hơn suất điện động.
> Độ giảm thế trong $Ir$ gần bằng 0.

@VD Bảng số liệu đo được của một pin. Suất điện động và điện trở trong của pin là
| I (A) | 0,10 | 0,20 | 0,30 | 0,40 |
| U (V) | 1,42 | 1,37 | 1,32 | 1,27 |
A. 1,42 V và 0,5 Ω.
B. 1,47 V và 5 Ω.
C. 1,27 V và 0,5 Ω.
*D. 1,47 V và 0,5 Ω.
> Mỗi lần I tăng 0,1 A thì U giảm 0,05 V; ngoại suy về I = 0.

@VD Để giảm sai số khi xác định $\mathscr{E}$ và r, cách làm tốt nhất là
A. chỉ đo một cặp giá trị (U, I) thật chính xác.
B. dùng pin mới cho mỗi lần đo.
C. để mạch kín thật lâu trước khi đọc.
*D. đo nhiều cặp giá trị (U, I) rồi vẽ đường thẳng đi gần các điểm nhất.
> Đường thẳng làm khớp trung bình hóa sai số ngẫu nhiên.

@VD Phương án chỉ dùng ampe kế lí tưởng và hai điện trở đã biết: với $R_1 = 2$ Ω ampe kế chỉ 0,6 A, với $R_2 = 5$ Ω ampe kế chỉ 0,3 A. Suất điện động và điện trở trong của pin là
A. 1,8 V và 0,5 Ω.
B. 1,5 V và 1 Ω.
*C. 1,8 V và 1 Ω.
D. 1,2 V và 2 Ω.
> $0{,}6(2 + r) = 0{,}3(5 + r)$.

@VDC Với số liệu ở câu trên, nếu ampe kế có điện trở 0,5 Ω thì điện trở trong thực của pin là
A. 1 Ω.
*B. 0,5 Ω.
C. 1,5 Ω.
D. 0,25 Ω.
> Phép tính trên cho tổng $r + R_A = 1$ Ω.

@VDC Mắc vôn kế có điện trở 1000 Ω vào hai cực pin để hở, pin có suất điện động 1,5 V và điện trở trong 1 Ω. Sai số tỉ đối khi coi số chỉ vôn kế là suất điện động xấp xỉ
A. 1%.
B. 0,01%.
*C. 0,1%.
D. 10%.
> $U = 1{,}5\cdot\dfrac{1000}{1001}$, sai số $\dfrac{1}{1001}$.

@VDC Mắc pin với điện trở $R_1 = 1$ Ω hoặc $R_2 = 4$ Ω thì công suất mạch ngoài đều bằng 0,5 W. Suất điện động và điện trở trong của pin là
*A. 2,12 V và 2 Ω.
B. 2,12 V và 2,5 Ω.
C. 1,5 V và 0,5 Ω.
D. 1,5 V và 2 Ω.
> Hai giá trị R cho cùng công suất thì $R_1R_2 = r^2$; $0{,}5 = \dfrac{\mathscr{E}^2\cdot 1}{3^2}$.

@VDC Từ phép đo, một pin có suất điện động 1,5 V và điện trở trong 0,5 Ω. Công suất lớn nhất mà pin cung cấp được cho mạch ngoài là
A. 2,25 W.
B. 4,5 W.
*C. 1,125 W.
D. 0,75 W.
> $P_{\max} = \dfrac{\mathscr{E}^2}{4r}$ khi $R = r$.

@VDC Một học sinh mắc nhầm vôn kế vào hai đầu biến trở (không gồm điện trở bảo vệ $R_0 = 2$ Ω), thu được đồ thị U theo I là đường thẳng cắt trục U ở 1,5 V và có độ dốc 2,5 Ω. Điện trở trong của pin là
A. 2,5 Ω.
*B. 0,5 Ω.
C. 4,5 Ω.
D. 2 Ω.
> Khi đó $U = \mathscr{E} - I(r + R_0)$.

# II
@ Bảng số liệu đo hiệu điện thế giữa hai cực một pin theo cường độ dòng điện.
| I (A) | 0,10 | 0,20 | 0,30 | 0,40 | 0,50 |
| U (V) | 1,52 | 1,44 | 1,36 | 1,28 | 1,20 |
a) TH Đ Khi cường độ dòng điện tăng thì hiệu điện thế giữa hai cực pin giảm.
> $U = \mathscr{E} - Ir$.
b) VD Đ Điện trở trong của pin là 0,8 Ω.
> $\dfrac{1{,}52 - 1{,}20}{0{,}4}$.
c) VD S Suất điện động của pin là 1,52 V.
> Ngoại suy về I = 0: $1{,}52 + 0{,}1\cdot 0{,}8 = 1{,}6$ V.
d) VDC S Cường độ dòng đoản mạch của pin là 1,5 A.
> $\dfrac{1{,}6}{0{,}8} = 2$ A.

@ Mạch đo gồm pin ($\mathscr{E} = 1{,}5$ V, $r = 1$ Ω), điện trở bảo vệ $R_0 = 4$ Ω, biến trở, ampe kế lí tưởng nối tiếp và vôn kế lí tưởng mắc ở hai cực pin.
a) TH S Vôn kế được mắc nối tiếp với pin để đo hiệu điện thế giữa hai cực.
> Vôn kế mắc song song với hai cực pin; ampe kế mới mắc nối tiếp.
b) VD S Khi biến trở bằng 0, ampe kế chỉ 1,5 A.
> $I = \dfrac{1{,}5}{1 + 4} = 0{,}3$ A.
c) VD Đ Khi biến trở bằng 10 Ω, vôn kế chỉ 1,4 V.
> $I = 0{,}1$ A, $U = 1{,}5 - 0{,}1$.
d) VDC Đ Nếu bỏ $R_0$ và vặn biến trở về 0 thì dòng điện có thể đạt 1,5 A, dễ làm hỏng pin và ampe kế.
> Gần đoản mạch: $I = \dfrac{\mathscr{E}}{r}$.

@ Đo bằng ampe kế lí tưởng và hai điện trở đã biết: với $R_1 = 4$ Ω ampe kế chỉ 0,3 A, với $R_2 = 9$ Ω ampe kế chỉ 0,15 A.
a) TH S Phương án này bắt buộc phải có vôn kế.
> Chỉ cần ampe kế và hai điện trở đã biết.
b) VD Đ Điện trở trong của pin là 1 Ω.
> $0{,}3(4 + r) = 0{,}15(9 + r)$.
c) VD Đ Suất điện động của pin là 1,5 V.
> $0{,}3\cdot 5$.
d) VDC S Nếu ampe kế có điện trở 0,2 Ω thì suất điện động thực của pin là 1,56 V.
> Điện trở ampe kế chỉ làm thay đổi kết quả của r (còn 0,8 Ω); $\mathscr{E} = 0{,}3(4 + 0{,}2 + 0{,}8) = 1{,}5$ V.

@ Đồ thị U theo I đo được cho hai pin P1 và P2.
fig: graph | I (A) | U (V) | 0,2,0.5 | 0,1.6,0.4 | P1: 0,1.5 2,0.5 ; P2: 0,1.2 2,0
a) TH Đ Pin P1 có suất điện động lớn hơn pin P2.
> So sánh giao điểm với trục U.
b) VD S Điện trở trong của pin P2 là 0,4 Ω.
> $r_2 = \dfrac{1{,}2}{2} = 0{,}6$ Ω.
c) VD Đ Ghép nối tiếp hai pin được bộ nguồn có suất điện động 2,7 V và điện trở trong 1,1 Ω.
> $r_1 = 0{,}5$ Ω; cộng suất điện động và điện trở trong.
d) VDC S Mắc riêng mỗi pin với điện trở 1 Ω thì pin P2 cho dòng điện lớn hơn.
> $I_1 = \dfrac{1{,}5}{1{,}5} = 1$ A, $I_2 = \dfrac{1{,}2}{1{,}6} = 0{,}75$ A.

# III
@VD Vôn kế lí tưởng mắc ở hai cực một pin để hở chỉ 1,5 V. Mắc thêm điện trở 2,5 Ω thì dòng điện là 0,5 A. Điện trở trong của pin là bao nhiêu Ω?
= 0,5 Ω
> $U = 1{,}25$ V, $r = \dfrac{1{,}5 - 1{,}25}{0{,}5}$.

@VD Hai lần đo cho (0,2 A; 2,6 V) và (0,6 A; 2,2 V). Suất điện động của nguồn là bao nhiêu V?
= 2,8 V
> $r = 1$ Ω, $\mathscr{E} = 2{,}6 + 0{,}2$.

@VD Đường U theo I của một pin cắt trục U tại 1,6 V và cắt trục I tại 2 A. Điện trở trong của pin là bao nhiêu Ω?
= 0,8 Ω
> $r = \dfrac{\mathscr{E}}{I_{\text{đm}}}$.

@VDC Dùng ampe kế lí tưởng và hai điện trở: với $R_1 = 2$ Ω ampe kế chỉ 0,5 A, với $R_2 = 5$ Ω ampe kế chỉ 0,25 A. Suất điện động của pin là bao nhiêu V?
= 1,5 V
> $0{,}5(2 + r) = 0{,}25(5 + r)$ nên $r = 1$ Ω.

@VDC Mắc vôn kế có điện trở 300 Ω vào hai cực pin để hở, pin có suất điện động 1,5 V và điện trở trong 2 Ω. Số chỉ vôn kế là bao nhiêu V (làm tròn đến hai chữ số thập phân)?
= 1,49 V
> $1{,}5\cdot\dfrac{300}{302}$.

@VDC Học sinh mắc vôn kế vào hai đầu biến trở, không gồm điện trở bảo vệ $R_0 = 3$ Ω, và đo được đồ thị U theo I có độ dốc 3,5 Ω. Điện trở trong của pin là bao nhiêu Ω?
= 0,5 Ω
> Độ dốc bằng $r + R_0$.
`;export{n as default};
