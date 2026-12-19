const c=String.raw`
title: Vận tốc, gia tốc trong dao động điều hòa
# I
@TH Một vật dao động điều hòa trên trục Ox đang chuyển động từ biên dương về vị trí cân bằng. Trong giai đoạn này
*A. vận tốc âm, gia tốc âm và vật chuyển động nhanh dần.
B. vận tốc âm, gia tốc dương và vật chuyển động chậm dần.
C. vận tốc dương, gia tốc âm và vật chuyển động chậm dần.
D. vật chuyển động nhanh dần đều.
> Vật đi về phía âm nên $v < 0$; $x > 0$ nên $a = -\omega^2 x < 0$. Hai đại lượng cùng dấu nên vật nhanh dần, nhưng gia tốc giảm dần nên không phải nhanh dần đều.

@TH Phát biểu nào sau đây **sai** về dao động điều hòa?
A. Gia tốc của vật bằng 0 khi vật đi qua vị trí cân bằng.
B. Tốc độ của vật lớn nhất khi vật đi qua vị trí cân bằng.
*C. Dao động điều hòa là chuyển động biến đổi đều.
D. Độ lớn gia tốc của vật lớn nhất khi vật ở biên.
> Gia tốc $a = -\omega^2 x$ thay đổi theo li độ nên không phải chuyển động biến đổi đều; vật nhanh dần khi về vị trí cân bằng và chậm dần khi ra biên.

@TH Đồ thị biểu diễn gia tốc $a$ theo li độ $x$ của một vật dao động điều hòa là
A. một đường elip.
B. một đường hình sin.
C. một đoạn thẳng có hệ số góc dương.
*D. một đoạn thẳng đi qua gốc tọa độ, có hệ số góc âm.
> $a = -\omega^2 x$ với $-A \le x \le A$: đoạn thẳng qua gốc, hệ số góc $-\omega^2$.

@TH Đồ thị biểu diễn vận tốc $v$ theo li độ $x$ của một vật dao động điều hòa là
A. một đoạn thẳng đi qua gốc tọa độ.
*B. một đường elip.
C. một đường hình sin.
D. một đường parabol.
> Từ $x = A\cos\alpha$ và $v = -\omega A\sin\alpha$ suy ra $\dfrac{x^2}{A^2} + \dfrac{v^2}{\omega^2A^2} = 1$, là phương trình elip.

@VD Một vật dao động điều hòa theo phương trình $x = 5\cos(4\pi t)$ (cm). Tốc độ cực đại của vật xấp xỉ
A. 15,7 cm/s.
B. 20 cm/s.
C. 31,4 cm/s.
*D. 62,8 cm/s.
> $v_{\max} = \omega A = 20\pi$ cm/s.

@VD Một vật dao động điều hòa với biên độ 4 cm và tần số góc 10 rad/s. Độ lớn gia tốc cực đại của vật là
A. 0,4 m/s².
B. 40 m/s².
*C. 4 m/s².
D. 0,04 m/s².
> $a_{\max} = \omega^2 A = 100\cdot 0{,}04$.

@VD Một vật dao động điều hòa với tần số góc 5 rad/s. Khi vật có li độ 3 cm thì gia tốc của vật là
A. 75 cm/s².
*B. $-75$ cm/s².
C. $-15$ cm/s².
D. 15 cm/s².
> $a = -25\cdot 3$.

@VD Một vật dao động điều hòa với biên độ 10 cm và tần số góc $2\pi$ rad/s. Khi vật có li độ 6 cm thì tốc độ của vật xấp xỉ
A. 37,7 cm/s.
B. 62,8 cm/s.
C. 12,6 cm/s.
*D. 50,3 cm/s.
> $|v| = \omega\sqrt{A^2 - x^2} = 2\pi\cdot 8$.

@VD Một vật dao động điều hòa có tốc độ cực đại 30 cm/s và độ lớn gia tốc cực đại 150 cm/s². Tần số góc của dao động là
*A. 5 rad/s.
B. 0,2 rad/s.
C. 25 rad/s.
D. 4500 rad/s.
> $\omega = \dfrac{a_{\max}}{v_{\max}}$.

@VD Hình bên là đồ thị vận tốc theo thời gian của một vật dao động điều hòa. Biên độ dao động của vật xấp xỉ
fig: graph | t (s) | v (cm/s) | 0,1,0.25 | -20,20,10 | 0,20 0.025,19.021 0.05,16.18 0.075,11.756 0.1,6.18 0.125,0 0.15,-6.18 0.175,-11.756 0.2,-16.18 0.225,-19.021 0.25,-20 0.275,-19.021 0.3,-16.18 0.325,-11.756 0.35,-6.18 0.375,0 0.4,6.18 0.425,11.756 0.45,16.18 0.475,19.021 0.5,20 0.525,19.021 0.55,16.18 0.575,11.756 0.6,6.18 0.625,0 0.65,-6.18 0.675,-11.756 0.7,-16.18 0.725,-19.021 0.75,-20 0.775,-19.021 0.8,-16.18 0.825,-11.756 0.85,-6.18 0.875,0 0.9,6.18 0.925,11.756 0.95,16.18 0.975,19.021 1,20
*A. 1,59 cm.
B. 20 cm.
C. 3,18 cm.
D. 10 cm.
> $v_{\max} = 20$ cm/s, $T = 0{,}5$ s nên $\omega = 4\pi$ rad/s; $A = \dfrac{v_{\max}}{\omega} = \dfrac{20}{4\pi}$.

@VD Một vật dao động điều hòa theo phương trình $x = 6\cos\left(\pi t + \dfrac{\pi}{3}\right)$ (cm). Vận tốc của vật tại thời điểm $t = 0$ xấp xỉ
A. 16,3 cm/s.
B. $-9{,}4$ cm/s.
*C. $-16{,}3$ cm/s.
D. 9,4 cm/s.
> $v = -6\pi\sin\dfrac{\pi}{3} = -3\sqrt{3}\pi$.

@VD Một vật dao động điều hòa. Khi qua vị trí cân bằng, tốc độ của vật là 40 cm/s; khi ở biên, độ lớn gia tốc là 200 cm/s². Biên độ dao động là
A. 5 cm.
*B. 8 cm.
C. 4 cm.
D. 0,2 cm.
> $\omega = \dfrac{200}{40} = 5$ rad/s, $A = \dfrac{40}{5}$.

@VD Một vật dao động điều hòa theo phương trình $x = 4\cos(2\pi t)$ (cm). Phương trình vận tốc của vật là
A. $v = 4\cos\left(2\pi t + \dfrac{\pi}{2}\right)$ (cm/s).
B. $v = 8\pi\cos\left(2\pi t - \dfrac{\pi}{2}\right)$ (cm/s).
*C. $v = 8\pi\cos\left(2\pi t + \dfrac{\pi}{2}\right)$ (cm/s).
D. $v = 8\pi\cos(2\pi t)$ (cm/s).
> $v = -8\pi\sin(2\pi t)$, vận tốc sớm pha $\dfrac{\pi}{2}$ so với li độ.

@VDC Một vật dao động điều hòa. Khi vật có li độ 3 cm thì tốc độ là 40 cm/s; khi vật có li độ 4 cm thì tốc độ là 30 cm/s. Biên độ dao động là
A. 7 cm.
B. 4 cm.
*C. 5 cm.
D. 10 cm.
> $\omega^2 = \dfrac{v_1^2 - v_2^2}{x_2^2 - x_1^2} = \dfrac{1600 - 900}{16 - 9} = 100$; $A^2 = 3^2 + \dfrac{40^2}{100}$.

@VDC Hình bên là đồ thị vận tốc theo thời gian của một vật dao động điều hòa (trục đứng tính theo đơn vị $\pi$ cm/s). Phương trình li độ của vật là
fig: graph | t (s) | v (π cm/s) | 0,1.5,0.25 | -10,10,5 | 0,10 0.0417,9.659 0.0833,8.66 0.125,7.071 0.1667,5 0.2083,2.588 0.25,0 0.2917,-2.588 0.3333,-5 0.375,-7.071 0.4167,-8.66 0.4583,-9.659 0.5,-10 0.5417,-9.659 0.5833,-8.66 0.625,-7.071 0.6667,-5 0.7083,-2.588 0.75,0 0.7917,2.588 0.8333,5 0.875,7.071 0.9167,8.66 0.9583,9.659 1,10 1.0417,9.659 1.0833,8.66 1.125,7.071 1.1667,5 1.2083,2.588 1.25,0 1.2917,-2.588 1.3333,-5 1.375,-7.071 1.4167,-8.66 1.4583,-9.659 1.5,-10
A. $x = 5\cos(2\pi t)$ (cm).
*B. $x = 5\cos\left(2\pi t - \dfrac{\pi}{2}\right)$ (cm).
C. $x = 10\cos\left(2\pi t - \dfrac{\pi}{2}\right)$ (cm).
D. $x = 5\cos\left(2\pi t + \dfrac{\pi}{2}\right)$ (cm).
> $T = 1$ s nên $\omega = 2\pi$ rad/s; $A = \dfrac{10\pi}{2\pi} = 5$ cm. Vận tốc cực đại dương tại $t = 0$: vật qua vị trí cân bằng theo chiều dương, $\varphi = -\dfrac{\pi}{2}$.

@VDC Một vật dao động điều hòa với chu kì 0,5 s và biên độ 4 cm. Trong một chu kì, khoảng thời gian mà tốc độ của vật không nhỏ hơn $8\sqrt{3}\pi$ cm/s là
*A. $\dfrac{1}{6}$ s.
B. $\dfrac{1}{3}$ s.
C. $\dfrac{1}{4}$ s.
D. $\dfrac{1}{12}$ s.
> $v_{\max} = 16\pi$ cm/s; $|v| \ge \dfrac{\sqrt{3}}{2}v_{\max}$ khi $|x| \le \dfrac{A}{2}$, chiếm $\dfrac{1}{3}$ chu kì.

@VDC Tại thời điểm $t$, một vật dao động điều hòa có li độ 3 cm. Tại thời điểm $t + \dfrac{T}{4}$, tốc độ của vật là 60 cm/s. Tần số góc của dao động là
A. 5 rad/s.
B. 10 rad/s.
C. 40 rad/s.
*D. 20 rad/s.
> Pha tăng thêm $\dfrac{\pi}{2}$ nên $|v(t + T/4)| = \omega|x(t)|$: $\omega = 60/3$.

@VDC Một vật dao động điều hòa có tốc độ cực đại 3 m/s và độ lớn gia tốc cực đại $30\pi$ m/s². Tại $t = 0$, vật đi qua vị trí cân bằng theo chiều dương. Thời điểm đầu tiên gia tốc của vật bằng $15\pi$ m/s² là
A. $\dfrac{1}{60}$ s.
B. $\dfrac{1}{30}$ s.
C. $\dfrac{1}{12}$ s.
*D. $\dfrac{7}{60}$ s.
> $\omega = \dfrac{30\pi}{3} = 10\pi$ rad/s. $a = \dfrac{a_{\max}}{2} > 0$ khi $x = -\dfrac{A}{2}$. Pha đi từ $-\dfrac{\pi}{2}$ đến $\dfrac{2\pi}{3}$: $\Delta\varphi = \dfrac{7\pi}{6}$, $t = \dfrac{7\pi/6}{10\pi}$.

# II
@ Một vật dao động điều hòa theo phương trình $x = 4\cos\left(5\pi t + \dfrac{\pi}{3}\right)$ (cm), $t$ tính bằng s.
a) TH S Vật có tốc độ lớn nhất khi ở vị trí biên.
> Ở biên vận tốc bằng 0; tốc độ lớn nhất $20\pi$ cm/s đạt được khi vật qua vị trí cân bằng.
b) VD Đ Độ lớn gia tốc cực đại của vật xấp xỉ 9,87 m/s².
> $\omega^2 A = 25\pi^2\cdot 0{,}04 = \pi^2$.
c) VD S Tại $t = 0$, vận tốc của vật có giá trị dương.
> $v(0) = -20\pi\sin\dfrac{\pi}{3} < 0$.
d) VDC S Khi vật có li độ 2 cm thì tốc độ của vật là $10\pi$ cm/s.
> $|v| = 5\pi\sqrt{16 - 4} = 10\sqrt{3}\pi$ cm/s.

@ Hình bên là đồ thị li độ theo thời gian của một vật dao động điều hòa.
fig: graph | t (s) | x (cm) | 0,1.2,0.2 | -6,6,3 | 0,6 0.0333,5.796 0.0667,5.196 0.1,4.243 0.1333,3 0.1667,1.553 0.2,0 0.2333,-1.553 0.2667,-3 0.3,-4.243 0.3333,-5.196 0.3667,-5.796 0.4,-6 0.4333,-5.796 0.4667,-5.196 0.5,-4.243 0.5333,-3 0.5667,-1.553 0.6,0 0.6333,1.553 0.6667,3 0.7,4.243 0.7333,5.196 0.7667,5.796 0.8,6 0.8333,5.796 0.8667,5.196 0.9,4.243 0.9333,3 0.9667,1.553 1,0 1.0333,-1.553 1.0667,-3 1.1,-4.243 1.1333,-5.196 1.1667,-5.796 1.2,-6
a) TH Đ Tại $t = 0$, vận tốc của vật bằng 0.
> Vật ở biên dương.
b) VD Đ Tốc độ cực đại của vật xấp xỉ 47,1 cm/s.
> $\omega = \dfrac{2\pi}{0{,}8} = 2{,}5\pi$, $v_{\max} = 15\pi$.
c) VD S Tại $t = 0{,}2$ s, độ lớn gia tốc của vật đạt cực đại.
> Lúc đó $x = 0$ nên $a = 0$.
d) VDC Đ Tại $t = 0{,}4$ s, gia tốc của vật có giá trị dương và độ lớn cực đại.
> $x = -6$ cm nên $a = -\omega^2 x = +\omega^2 A$.

@ Một vật dao động điều hòa. Khi đi qua vị trí cân bằng, tốc độ của vật là 20 cm/s; khi ở biên, độ lớn gia tốc là 2 m/s².
a) TH S Tại biên, gia tốc của vật bằng 0.
> Tại biên vận tốc bằng 0 nhưng gia tốc có độ lớn cực đại, ở đây là 2 m/s².
b) VD Đ Tần số góc của dao động là 10 rad/s.
> $\dfrac{200}{20}$.
c) VD Đ Biên độ dao động là 2 cm.
> $\dfrac{20}{10}$.
d) VDC S Khi tốc độ của vật là 10 cm/s thì độ lớn gia tốc là 100 cm/s².
> $|x| = \sqrt{A^2 - v^2/\omega^2} = \sqrt{3}$ cm, $|a| = 100\sqrt{3} \approx 173$ cm/s².

@ Vật (1) dao động điều hòa theo phương trình $x_1 = 3\cos(2\pi t)$ (cm). Vật (2) dao động điều hòa với vận tốc $v_2 = 6\pi\cos(2\pi t)$ (cm/s).
a) TH Đ Hai dao động có cùng tần số 1 Hz.
> $\omega = 2\pi$ rad/s.
b) VD S Biên độ dao động của vật (2) là 6 cm.
> $A_2 = \dfrac{6\pi}{2\pi} = 3$ cm.
c) VD Đ Li độ của vật (2) là $x_2 = 3\cos\left(2\pi t - \dfrac{\pi}{2}\right)$ (cm).
> Li độ trễ pha $\dfrac{\pi}{2}$ so với vận tốc.
d) VDC S Khi vật (1) ở biên dương thì vật (2) cũng ở biên dương.
> Lúc $t = 0$: $x_1 = 3$ cm còn $x_2 = 0$.

# III
@VD Một vật dao động điều hòa với biên độ 5 cm và tần số 2 Hz. Tốc độ cực đại của vật là bao nhiêu cm/s (làm tròn đến một chữ số thập phân)?
= 62,8 cm/s
> $2\pi\cdot 2\cdot 5 = 20\pi$.

@VD Một vật dao động điều hòa với tần số góc 10 rad/s. Khi vật có li độ $-2$ cm thì gia tốc của vật là bao nhiêu cm/s²?
= 200 cm/s²
> $a = -100\cdot(-2)$.

@VD Một vật dao động điều hòa với biên độ 10 cm và chu kì 1 s. Khi vật có li độ 8 cm thì tốc độ của vật là bao nhiêu cm/s (làm tròn đến hàng đơn vị)?
= 38 cm/s
> $2\pi\sqrt{100 - 64} = 12\pi \approx 37{,}7$.

@VDC Một vật dao động điều hòa. Khi vật có li độ 3 cm thì tốc độ là 16 cm/s; khi vật có li độ 4 cm thì tốc độ là 12 cm/s. Chu kì dao động là bao nhiêu giây (làm tròn đến hai chữ số thập phân)?
= 1,57 s
> $\omega^2 = \dfrac{256 - 144}{16 - 9} = 16$, $\omega = 4$ rad/s, $T = \dfrac{2\pi}{4}$.

@VDC Một vật dao động điều hòa với chu kì 0,5 s. Trong một chu kì, khoảng thời gian mà độ lớn gia tốc không nhỏ hơn $\dfrac{\sqrt{2}}{2}$ lần độ lớn gia tốc cực đại là bao nhiêu giây?
= 0,25 s
> Điều kiện $|x| \ge \dfrac{A}{\sqrt{2}}$ chiếm một nửa chu kì.

@VDC Tốc độ trung bình của một vật dao động điều hòa trong một chu kì là 20 cm/s. Tốc độ cực đại của vật là bao nhiêu cm/s (làm tròn đến một chữ số thập phân)?
= 31,4 cm/s
> $v_{tb} = \dfrac{4A}{T}$, $v_{\max} = \dfrac{2\pi A}{T}$ nên $v_{\max} = \dfrac{\pi}{2}v_{tb}$.
`;export{c as default};
