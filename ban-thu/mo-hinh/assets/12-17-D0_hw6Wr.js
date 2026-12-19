const n=String.raw`
title: Máy phát điện xoay chiều
# I
@VD Quay tay một máy phát điện nhỏ. Khi nối hai cực của máy với bóng đèn thì thấy quay nặng tay hơn so với khi để hở mạch, vì
A. bóng đèn làm tăng ma sát ở trục quay.
*B. dòng điện trong cuộn dây chịu lực từ cản trở chuyển động quay.
C. từ trường của nam châm mạnh lên khi có dòng điện.
D. điện trở của mạch giảm làm từ thông qua cuộn dây giảm.
> Theo định luật Lenz, dòng cảm ứng chống lại nguyên nhân sinh ra nó; cơ năng chuyển thành điện năng.

@TH Nói điện áp hiệu dụng của lưới điện là 220 V có nghĩa là
A. điện áp tức thời luôn bằng 220 V.
*B. dòng điện xoay chiều này tỏa nhiệt trên một điện trở như dòng điện không đổi ứng với điện áp 220 V.
C. điện áp cực đại là 220 V.
D. giá trị trung bình của điện áp trong một chu kì là 220 V.
> Giá trị hiệu dụng định nghĩa theo tác dụng nhiệt; điện áp cực đại khoảng 311 V.

@VD Một bóng đèn sợi đốt nối vào lưới điện 50 Hz. Trong mỗi giây, số lần cường độ dòng điện qua đèn bằng 0 là
A. 50 lần.
B. 25 lần.
*C. 100 lần.
D. 200 lần.
> Mỗi chu kì dòng điện qua 0 hai lần.

@VD Trong các máy phát điện công suất lớn, người ta thường cho nam châm (phần cảm) quay và giữ các cuộn dây (phần ứng) đứng yên, vì
A. nam châm luôn nhẹ hơn các cuộn dây.
B. cách đó làm tần số dòng điện tăng gấp đôi.
C. cuộn dây đứng yên tạo ra từ thông lớn hơn.
*D. dòng điện lớn được lấy ra trực tiếp từ cuộn dây đứng yên, không phải qua vành khuyên và chổi quét.
> Tiếp xúc trượt khó chịu được dòng điện và điện áp lớn.

@VD Khung dây 100 vòng, diện tích 200 cm², quay đều 50 vòng/s trong từ trường đều 0,2 T có trục quay vuông góc với đường sức. Suất điện động cực đại xấp xỉ
A. 251,3 V.
B. 40 V.
C. 88,9 V.
*D. 125,7 V.
> $E_0 = NBS\omega = 100\cdot 0{,}2\cdot 0{,}02\cdot 100\pi$.

@VD Suất điện động hiệu dụng của khung dây ở câu trên xấp xỉ
*A. 88,9 V.
B. 125,7 V.
C. 62,8 V.
D. 177,7 V.
> $\dfrac{125{,}7}{\sqrt{2}}$.

@VD Rôto của máy phát điện có 4 cặp cực, quay 750 vòng/phút. Tần số dòng điện phát ra là
*A. 50 Hz.
B. 25 Hz.
C. 3000 Hz.
D. 100 Hz.
> $f = pn = 4\cdot\dfrac{750}{60}$.

@VD Máy phát có rôto 10 cặp cực. Để phát dòng điện 50 Hz, rôto phải quay với tốc độ
A. 500 vòng/phút.
*B. 300 vòng/phút.
C. 50 vòng/phút.
D. 3000 vòng/phút.
> $n = \dfrac{f}{p} = 5$ vòng/s.

@VD Suất điện động $e = 220\sqrt{2}\cos(100\pi t)$ V có giá trị hiệu dụng và tần số lần lượt là
*A. 220 V; 50 Hz.
B. 311 V; 50 Hz.
C. 220 V; 100 Hz.
D. 311 V; 100 Hz.
> $\omega = 2\pi f$.

@VD Từ thông cực đại qua cả khung dây là $\dfrac{2}{\pi}$ Wb, khung quay đều 50 vòng/s. Suất điện động cực đại là
*A. 200 V.
B. 100 V.
C. 400 V.
D. 141 V.
> $E_0 = \omega\Phi_0 = 100\pi\cdot\dfrac{2}{\pi}$.

@VD Máy phát có suất điện động hiệu dụng 100 V, điện trở trong không đáng kể, nối với điện trở 50 Ω. Công suất tỏa nhiệt trên điện trở là
A. 100 W.
B. 400 W.
C. 141 W.
*D. 200 W.
> $P = \dfrac{E^2}{R}$.

@VD Đồ thị suất điện động của một máy phát theo thời gian như hình. Giá trị hiệu dụng và tần số lần lượt là
fig: graph | t (s) | e (V) | 0,0.04,0.01 | -200,200,100 | 0,0 0.0005,31.287 0.001,61.803 0.0015,90.798 0.002,117.557 0.0025,141.421 0.003,161.803 0.0035,178.201 0.004,190.211 0.0045,197.538 0.005,200 0.0055,197.538 0.006,190.211 0.0065,178.201 0.007,161.803 0.0075,141.421 0.008,117.557 0.0085,90.798 0.009,61.803 0.0095,31.287 0.01,0 0.0105,-31.287 0.011,-61.803 0.0115,-90.798 0.012,-117.557 0.0125,-141.421 0.013,-161.803 0.0135,-178.201 0.014,-190.211 0.0145,-197.538 0.015,-200 0.0155,-197.538 0.016,-190.211 0.0165,-178.201 0.017,-161.803 0.0175,-141.421 0.018,-117.557 0.0185,-90.798 0.019,-61.803 0.0195,-31.287 0.02,0 0.0205,31.287 0.021,61.803 0.0215,90.798 0.022,117.557 0.0225,141.421 0.023,161.803 0.0235,178.201 0.024,190.211 0.0245,197.538 0.025,200 0.0255,197.538 0.026,190.211 0.0265,178.201 0.027,161.803 0.0275,141.421 0.028,117.557 0.0285,90.798 0.029,61.803 0.0295,31.287 0.03,0 0.0305,-31.287 0.031,-61.803 0.0315,-90.798 0.032,-117.557 0.0325,-141.421 0.033,-161.803 0.0335,-178.201 0.034,-190.211 0.0345,-197.538 0.035,-200 0.0355,-197.538 0.036,-190.211 0.0365,-178.201 0.037,-161.803 0.0375,-141.421 0.038,-117.557 0.0385,-90.798 0.039,-61.803 0.0395,-31.287 0.04,0
A. 200 V; 50 Hz.
B. 141 V; 25 Hz.
*C. 141 V; 50 Hz.
D. 200 V; 25 Hz.
> Biên độ 200 V, chu kì 0,02 s.

@VD Khi tăng tốc độ quay của khung dây lên gấp đôi thì
A. suất điện động cực đại tăng gấp đôi, tần số không đổi.
B. suất điện động cực đại không đổi, tần số tăng gấp đôi.
*C. suất điện động cực đại và tần số đều tăng gấp đôi.
D. suất điện động cực đại tăng gấp bốn.
> $E_0 \propto \omega$ và $f \propto \omega$.

@VDC Khung dây quay đều, lúc $t = 0$ pháp tuyến cùng hướng từ trường; suất điện động cực đại 100 V. Khi khung quay được 30° thì độ lớn suất điện động là
A. 86,6 V.
*B. 50 V.
C. 0.
D. 100 V.
> $\Phi = \Phi_0\cos\omega t$ nên $e = E_0\sin\omega t = 100\sin 30°$.

@VDC Máy phát điện ba pha có ba suất điện động cùng biên độ $E_0$, lệch pha nhau từng đôi $\dfrac{2\pi}{3}$. Khi suất điện động thứ nhất đạt $E_0$ thì hai suất điện động còn lại bằng
A. 0 và 0.
B. $\dfrac{E_0}{2}$ và $\dfrac{E_0}{2}$.
C. $E_0$ và $-E_0$.
*D. $-\dfrac{E_0}{2}$ và $-\dfrac{E_0}{2}$.
> $\cos(\pm 120°) = -\dfrac{1}{2}$.

@VDC Máy phát có suất điện động cực đại $200\sqrt{2}$ V, điện trở trong không đáng kể, nối với điện trở 100 Ω. Điện năng tiêu thụ trong 1 giờ là
A. 0,8 kWh.
B. 0,2 kWh.
C. 400 kWh.
*D. 0,4 kWh.
> $P = \dfrac{200^2}{100} = 400$ W.

@VDC Khung dây 50 vòng, diện tích 0,04 m² quay trong từ trường đều 0,25 T. Để suất điện động hiệu dụng là 220 V, khung phải quay với tốc độ xấp xỉ
A. 49,5 vòng/s.
B. 622 vòng/s.
*C. 99 vòng/s.
D. 70 vòng/s.
> $\omega = \dfrac{220\sqrt{2}}{50\cdot 0{,}25\cdot 0{,}04} \approx 622$ rad/s; $n = \dfrac{\omega}{2\pi}$.

@VDC Máy phát có suất điện động hiệu dụng 120 V, điện trở trong 2 Ω, nối với điện trở 22 Ω. Điện áp hiệu dụng giữa hai đầu điện trở là
A. 120 V.
B. 100 V.
*C. 110 V.
D. 10 V.
> $I = \dfrac{120}{24} = 5$ A; $U = 5\cdot 22$.

# II
@ Khung dây 200 vòng, diện tích 100 cm², quay đều 3000 vòng/phút trong từ trường đều 0,1 T, trục quay vuông góc với đường sức. Lúc $t = 0$, pháp tuyến của khung cùng hướng từ trường.
a) TH S Tần số của suất điện động là 3000 Hz.
> 3000 vòng/phút là 50 vòng/s nên tần số là 50 Hz.
b) VD Đ Từ thông cực đại qua cả khung là 0,2 Wb.
> $NBS = 200\cdot 0{,}1\cdot 0{,}01$.
c) VD S Suất điện động cực đại là 31,4 V.
> $0{,}2\cdot 100\pi \approx 62{,}8$ V.
d) VDC S Biểu thức suất điện động là $e = 62{,}8\cos(100\pi t)$ V.
> $\Phi = 0{,}2\cos(100\pi t)$ nên $e = 62{,}8\sin(100\pi t)$ V.

@ Bảng cho số cặp cực và tốc độ quay của rôto ở một số máy phát điện.
| Số cặp cực | 1 | 2 | 4 |
| Tốc độ (vòng/phút) | 3000 | 1500 | 1000 |
a) TH S Máy 1 cặp cực quay 3000 vòng/phút phát dòng điện 3000 Hz.
> $f = pn$ với n tính bằng vòng/s: $1\cdot\dfrac{3000}{60} = 50$ Hz.
b) VD Đ Máy 2 cặp cực quay 1500 vòng/phút cũng phát dòng điện 50 Hz.
> $f = 2\cdot 25$.
c) VD S Máy 4 cặp cực trong bảng phát dòng điện 50 Hz.
> $f = 4\cdot\dfrac{1000}{60} \approx 66{,}7$ Hz.
d) VDC Đ Rôto máy thủy điện quay 125 vòng/phút cần 24 cặp cực để phát dòng điện 50 Hz.
> $p = \dfrac{50}{125/60} = 24$.

@ Đồ thị suất điện động của một máy phát điện theo thời gian như hình. Máy nối với điện trở 50 Ω, bỏ qua điện trở trong.
fig: graph | t (s) | e (V) | 0,0.08,0.02 | -100,100,50 | 0,0 0.001,15.643 0.002,30.902 0.003,45.399 0.004,58.779 0.005,70.711 0.006,80.902 0.007,89.101 0.008,95.106 0.009,98.769 0.01,100 0.011,98.769 0.012,95.106 0.013,89.101 0.014,80.902 0.015,70.711 0.016,58.779 0.017,45.399 0.018,30.902 0.019,15.643 0.02,0 0.021,-15.643 0.022,-30.902 0.023,-45.399 0.024,-58.779 0.025,-70.711 0.026,-80.902 0.027,-89.101 0.028,-95.106 0.029,-98.769 0.03,-100 0.031,-98.769 0.032,-95.106 0.033,-89.101 0.034,-80.902 0.035,-70.711 0.036,-58.779 0.037,-45.399 0.038,-30.902 0.039,-15.643 0.04,0 0.041,15.643 0.042,30.902 0.043,45.399 0.044,58.779 0.045,70.711 0.046,80.902 0.047,89.101 0.048,95.106 0.049,98.769 0.05,100 0.051,98.769 0.052,95.106 0.053,89.101 0.054,80.902 0.055,70.711 0.056,58.779 0.057,45.399 0.058,30.902 0.059,15.643 0.06,0 0.061,-15.643 0.062,-30.902 0.063,-45.399 0.064,-58.779 0.065,-70.711 0.066,-80.902 0.067,-89.101 0.068,-95.106 0.069,-98.769 0.07,-100 0.071,-98.769 0.072,-95.106 0.073,-89.101 0.074,-80.902 0.075,-70.711 0.076,-58.779 0.077,-45.399 0.078,-30.902 0.079,-15.643 0.08,0
a) TH Đ Chu kì của suất điện động là 0,04 s.
> Đọc trên đồ thị.
b) VD S Tần số của suất điện động là 50 Hz.
> $f = \dfrac{1}{0{,}04} = 25$ Hz.
c) VD Đ Suất điện động hiệu dụng xấp xỉ 70,7 V.
> $\dfrac{100}{\sqrt{2}}$.
d) VDC S Công suất tỏa nhiệt trên điện trở là 200 W.
> $\dfrac{70{,}7^2}{50} = 100$ W.

@ Máy phát điện ba pha tạo ra ba suất điện động $e_1 = E_0\sin\omega t$, $e_2 = E_0\sin\left(\omega t - \dfrac{2\pi}{3}\right)$, $e_3 = E_0\sin\left(\omega t + \dfrac{2\pi}{3}\right)$.
a) TH Đ Ba suất điện động có cùng tần số và cùng biên độ.
> Cùng $E_0$ và $\omega$.
b) VD Đ Khi $e_1 = 0$ và đang tăng thì $e_2 \approx -0{,}87E_0$.
> $\sin(-120°) = -\dfrac{\sqrt{3}}{2}$.
c) VD S Tổng ba suất điện động tại mọi thời điểm bằng $E_0$.
> Tổng ba sin lệch nhau 120° luôn bằng 0.
d) VDC S Với $E_0 = 311$ V, khi $e_1 = 311$ V thì $e_2 = 155{,}5$ V.
> $e_2 = 311\sin(90° - 120°) = -155{,}5$ V.

# III
@VD Khung dây 500 vòng, diện tích 0,02 m², quay đều với tốc độ góc $100\pi$ rad/s trong từ trường đều 0,1 T. Suất điện động cực đại là bao nhiêu vôn (làm tròn đến hàng đơn vị)?
= 314 V
> $500\cdot 0{,}1\cdot 0{,}02\cdot 100\pi$.

@VD Máy phát có rôto 6 cặp cực phát dòng điện 60 Hz. Rôto quay bao nhiêu vòng/phút?
= 600
> $n = \dfrac{60}{6} = 10$ vòng/s.

@VD Máy phát có $e = 100\sqrt{2}\cos(100\pi t)$ V, điện trở trong 10 Ω, nối với điện trở 40 Ω. Cường độ dòng điện hiệu dụng là bao nhiêu ampe?
= 2 A
> $\dfrac{100}{40 + 10}$.

@VDC Với mạch ở câu trên, nhiệt lượng tỏa ra trên điện trở 40 Ω trong 10 phút là bao nhiêu kJ?
= 96 kJ
> $2^2\cdot 40\cdot 600 = 96\,000$ J.

@VDC Khung dây quay đều với $\omega = 100\pi$ rad/s, lúc $t = 0$ pháp tuyến cùng hướng từ trường, suất điện động cực đại 200 V. Độ lớn suất điện động tại thời điểm $t = \dfrac{1}{600}$ s là bao nhiêu vôn?
= 100 V
> $e = 200\sin\dfrac{\pi}{6}$.

@VDC Khung dây 100 vòng, diện tích 0,05 m² quay trong từ trường đều 0,2 T. Để suất điện động hiệu dụng 220 V, khung phải quay bao nhiêu vòng/s?
= 49,5
> $\omega = \dfrac{220\sqrt{2}}{100\cdot 0{,}2\cdot 0{,}05} \approx 311$ rad/s; $n = \dfrac{\omega}{2\pi}$.
`;export{n as default};
