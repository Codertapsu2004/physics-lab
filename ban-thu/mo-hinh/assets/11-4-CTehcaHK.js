const t=String.raw`
title: Bài tập về dao động điều hòa
# I
@TH Một vật dao động điều hòa với chu kì $T$. Khoảng thời gian giữa hai lần liên tiếp tốc độ của vật đạt cực đại là
A. $T$.
*B. $\dfrac{T}{2}$.
C. $\dfrac{T}{4}$.
D. $2T$.
> Tốc độ cực đại khi vật qua vị trí cân bằng, mà trong một chu kì vật qua vị trí cân bằng hai lần (theo hai chiều). Vận tốc thì chỉ lặp lại sau $T$.

@TH Vận tốc và gia tốc của một vật dao động điều hòa cùng chiều với nhau khi vật
*A. chuyển động từ biên về vị trí cân bằng.
B. chuyển động từ vị trí cân bằng ra biên.
C. đang ở vị trí biên.
D. Không có lúc nào vận tốc và gia tốc cùng chiều.
> Gia tốc luôn hướng về vị trí cân bằng. Khi vật đi về vị trí cân bằng thì vận tốc cũng hướng về đó nên hai vectơ cùng chiều và vật nhanh dần.

@TH Tốc độ trung bình của một vật dao động điều hòa với biên độ $A$, chu kì $T$ trong khoảng thời gian bằng nửa chu kì
A. phụ thuộc vào thời điểm bắt đầu tính.
B. bằng 0.
*C. luôn bằng $\dfrac{4A}{T}$, không phụ thuộc thời điểm bắt đầu tính.
D. bằng tốc độ cực đại của vật.
> Trong nửa chu kì, dù bắt đầu từ đâu, vật luôn đi được quãng đường $2A$. Điều này không đúng với khoảng thời gian $\dfrac{T}{4}$.

@TH Một vật dao động điều hòa với chu kì $T$. Tại thời điểm $t_1$ vật có li độ $x_1$ và vận tốc $v_1$. Tại thời điểm $t_2 = t_1 + \dfrac{T}{2}$, li độ và vận tốc của vật là
*A. $x_2 = -x_1$ và $v_2 = -v_1$.
B. $x_2 = x_1$ và $v_2 = -v_1$.
C. $x_2 = -x_1$ và $v_2 = v_1$.
D. $x_2 = x_1$ và $v_2 = v_1$.
> Sau nửa chu kì, pha tăng thêm $\pi$, mọi đại lượng biến thiên điều hòa cùng tần số đều đổi dấu.

@VD Một vật dao động điều hòa với biên độ 5 cm, chu kì 2 s. Chọn gốc thời gian lúc vật đi qua vị trí cân bằng theo chiều âm. Phương trình dao động là
A. $x = 5\cos\left(\pi t - \dfrac{\pi}{2}\right)$ (cm).
*B. $x = 5\cos\left(\pi t + \dfrac{\pi}{2}\right)$ (cm).
C. $x = 5\cos\left(2\pi t + \dfrac{\pi}{2}\right)$ (cm).
D. $x = 5\cos(\pi t)$ (cm).
> $\omega = \pi$ rad/s; $x(0) = 0$ và li độ đang giảm nên $\varphi = \dfrac{\pi}{2}$.

@VD Một vật dao động điều hòa theo phương trình $x = 10\cos(2\pi t)$ (cm). Tốc độ trung bình của vật trong một chu kì là
A. 20 cm/s.
*B. 40 cm/s.
C. 62,8 cm/s.
D. 0.
> $v_{tb} = \dfrac{4A}{T} = \dfrac{40}{1}$.

@VD Một vật dao động điều hòa theo phương trình $x = 4\cos\left(\pi t - \dfrac{\pi}{2}\right)$ (cm). Quãng đường vật đi được trong 2,5 s đầu tiên là
*A. 20 cm.
B. 18 cm.
C. 16 cm.
D. 24 cm.
> $T = 2$ s; $2{,}5$ s $= T + \dfrac{T}{4}$, xuất phát từ vị trí cân bằng: $4A + A$.

@VD Một vật dao động điều hòa với tốc độ cực đại $16\pi$ cm/s và chu kì 0,5 s. Chiều dài quỹ đạo của vật là
A. 4 cm.
B. 16 cm.
C. 2 cm.
*D. 8 cm.
> $\omega = 4\pi$ rad/s, $A = \dfrac{16\pi}{4\pi} = 4$ cm, quỹ đạo dài $2A$.

@VD Một vật dao động điều hòa với biên độ 6 cm, tần số 2 Hz. Tại $t = 0$ vật ở biên âm. Li độ của vật tại $t = \dfrac{1}{12}$ s là
A. 0.
B. 3 cm.
C. $-3\sqrt{3}$ cm.
*D. $-3$ cm.
> Pha $\pi + 4\pi\cdot\dfrac{1}{12} = \dfrac{4\pi}{3}$, $x = 6\cos\dfrac{4\pi}{3}$.

@VD Hình bên là đồ thị li độ theo thời gian của một vật dao động điều hòa. Pha ban đầu của dao động là
fig: graph | t (s) | x (cm) | 0,1.6,0.2 | -8,8,4 | 0,4 0.04,5.353 0.08,6.472 0.12,7.308 0.16,7.825 0.2,8 0.24,7.825 0.28,7.308 0.32,6.472 0.36,5.353 0.4,4 0.44,2.472 0.48,0.836 0.52,-0.836 0.56,-2.472 0.6,-4 0.64,-5.353 0.68,-6.472 0.72,-7.308 0.76,-7.825 0.8,-8 0.84,-7.825 0.88,-7.308 0.92,-6.472 0.96,-5.353 1,-4 1.04,-2.472 1.08,-0.836 1.12,0.836 1.16,2.472 1.2,4 1.24,5.353 1.28,6.472 1.32,7.308 1.36,7.825 1.4,8 1.44,7.825 1.48,7.308 1.52,6.472 1.56,5.353 1.6,4
A. $\dfrac{\pi}{3}$.
*B. $-\dfrac{\pi}{3}$.
C. $\dfrac{\pi}{6}$.
D. $-\dfrac{\pi}{6}$.
> Lúc $t = 0$: $x = 4$ cm $= \dfrac{A}{2}$ và li độ đang tăng, nên $\varphi = -\dfrac{\pi}{3}$.

@VD Một vật dao động điều hòa với biên độ 5 cm và tần số góc 4 rad/s. Khi độ lớn gia tốc của vật là 48 cm/s² thì tốc độ của vật là
*A. 16 cm/s.
B. 20 cm/s.
C. 12 cm/s.
D. 9 cm/s.
> $|x| = \dfrac{48}{16} = 3$ cm, $|v| = 4\sqrt{25 - 9}$.

@VD Một vật dao động điều hòa có độ lớn gia tốc cực đại 2 m/s² và tốc độ cực đại 0,4 m/s. Biên độ dao động là
A. 5 cm.
B. 20 cm.
*C. 8 cm.
D. 2 cm.
> $A = \dfrac{v_{\max}^2}{a_{\max}} = \dfrac{0{,}16}{2}$ m.

@VD Một vật dao động điều hòa theo phương trình $x = 6\cos\left(2\pi t + \dfrac{\pi}{3}\right)$ (cm). Kể từ $t = 0$, thời điểm đầu tiên vật đi qua vị trí cân bằng là
A. $\dfrac{1}{6}$ s.
*B. $\dfrac{1}{12}$ s.
C. $\dfrac{1}{4}$ s.
D. $\dfrac{5}{12}$ s.
> Pha tăng từ $\dfrac{\pi}{3}$ đến $\dfrac{\pi}{2}$: $2\pi t = \dfrac{\pi}{6}$.

@VDC Một vật dao động điều hòa với biên độ 4 cm và chu kì $T$. Quãng đường lớn nhất vật đi được trong khoảng thời gian $\dfrac{T}{6}$ là
A. 2 cm.
B. $4\sqrt{3}$ cm.
*C. 4 cm.
D. $2\sqrt{3}$ cm.
> Quãng đường lớn nhất khi vật đi đối xứng qua vị trí cân bằng: $S_{\max} = 2A\sin\dfrac{\Delta\varphi}{2} = 2\cdot 4\sin\dfrac{\pi}{6}$.

@VDC Một vật dao động điều hòa với biên độ 10 cm và chu kì 2 s. Tốc độ trung bình lớn nhất của vật trong khoảng thời gian $\dfrac{1}{3}$ s là
*A. 30 cm/s.
B. $20\sqrt{3}$ cm/s.
C. 15 cm/s.
D. 60 cm/s.
> $\Delta\varphi = \pi\cdot\dfrac{1}{3}$, $S_{\max} = 2A\sin\dfrac{\pi}{6} = 10$ cm; $v = \dfrac{10}{1/3}$.

@VDC Một vật dao động điều hòa theo phương trình $x = 4\cos\left(4\pi t - \dfrac{\pi}{3}\right)$ (cm). Trong khoảng thời gian $0 < t \le 1{,}2$ s, số lần vật đi qua vị trí có li độ 2 cm là
A. 4.
B. 6.
C. 3.
*D. 5.
> $T = 0{,}5$ s; 1 s đầu là 2 chu kì cho 4 lần. Trong 0,2 s cuối, pha tăng thêm $0{,}8\pi$, từ $-\dfrac{\pi}{3}$ đến $0{,}47\pi$, đi qua pha $\dfrac{\pi}{3}$ thêm 1 lần.

@VDC Một vật dao động điều hòa. Tại thời điểm $t_1$, vật có li độ 3 cm và vận tốc $-60\sqrt{3}$ cm/s; tại thời điểm $t_2$, vật có li độ $3\sqrt{2}$ cm và vận tốc $60\sqrt{2}$ cm/s. Biên độ dao động là
A. $3\sqrt{3}$ cm.
B. 9 cm.
*C. 6 cm.
D. 12 cm.
> $\omega^2 = \dfrac{10800 - 7200}{18 - 9} = 400$; $A^2 = 9 + \dfrac{10800}{400} = 36$.

@VDC Hai chất điểm dao động điều hòa trên hai đường thẳng song song sát nhau, vị trí cân bằng nằm trên cùng một đường vuông góc với quỹ đạo, với $x_1 = 4\cos(\omega t)$ (cm) và $x_2 = 4\sqrt{3}\cos\left(\omega t + \dfrac{\pi}{2}\right)$ (cm). Khoảng cách lớn nhất giữa hai chất điểm theo phương dao động là
A. $4(1 + \sqrt{3})$ cm.
B. 4 cm.
C. $4\sqrt{3}$ cm.
*D. 8 cm.
> $x_1 - x_2$ là dao động điều hòa với biên độ $\sqrt{4^2 + (4\sqrt{3})^2}$ vì hai dao động vuông pha.

# II
@ Một vật dao động điều hòa trên quỹ đạo thẳng dài 12 cm, thực hiện 20 dao động toàn phần trong 10 s. Tại $t = 0$, vật có li độ 3 cm và đang chuyển động theo chiều âm.
a) TH S Biên độ dao động là 12 cm.
> Biên độ bằng một nửa chiều dài quỹ đạo: $A = 6$ cm.
b) VD Đ Tần số góc của dao động là $4\pi$ rad/s.
> $T = 0{,}5$ s.
c) VD S Pha ban đầu của dao động là $-\dfrac{\pi}{3}$.
> Li độ $\dfrac{A}{2}$ và đang giảm nên $\varphi = \dfrac{\pi}{3}$.
d) VDC Đ Tốc độ trung bình của vật từ $t = 0$ đến lần đầu tiên vật qua vị trí cân bằng là 72 cm/s.
> Pha tăng $\dfrac{\pi}{6}$, mất $\dfrac{T}{12} = \dfrac{1}{24}$ s; quãng đường 3 cm.

@ Hình bên là đồ thị li độ theo thời gian của một vật dao động điều hòa.
fig: graph | t (s) | x (cm) | 0,0.8,0.1 | -4,4,2 | 0,0 0.02,-1.236 0.04,-2.351 0.06,-3.236 0.08,-3.804 0.1,-4 0.12,-3.804 0.14,-3.236 0.16,-2.351 0.18,-1.236 0.2,0 0.22,1.236 0.24,2.351 0.26,3.236 0.28,3.804 0.3,4 0.32,3.804 0.34,3.236 0.36,2.351 0.38,1.236 0.4,0 0.42,-1.236 0.44,-2.351 0.46,-3.236 0.48,-3.804 0.5,-4 0.52,-3.804 0.54,-3.236 0.56,-2.351 0.58,-1.236 0.6,0 0.62,1.236 0.64,2.351 0.66,3.236 0.68,3.804 0.7,4 0.72,3.804 0.74,3.236 0.76,2.351 0.78,1.236 0.8,0
a) TH Đ Biên độ dao động là 4 cm.
> Giá trị cực đại của li độ.
b) VD S Tại $t = 0$, vật đi qua vị trí cân bằng theo chiều dương.
> Ngay sau $t = 0$ li độ âm: vật đi theo chiều âm.
c) VD Đ Tốc độ cực đại của vật xấp xỉ 62,8 cm/s.
> $T = 0{,}4$ s, $\omega = 5\pi$, $v_{\max} = 20\pi$.
d) VDC S Quãng đường vật đi được trong 0,5 s đầu tiên là 16 cm.
> $0{,}5$ s $= T + \dfrac{T}{4}$, xuất phát từ vị trí cân bằng: $4A + A = 20$ cm.

@ Một vật dao động điều hòa có tốc độ cực đại $20\pi$ cm/s và độ lớn gia tốc cực đại $2\pi^2$ m/s².
a) TH S Độ lớn gia tốc đạt cực đại khi vật đi qua vị trí cân bằng.
> $a = -\omega^2x$ nên tại vị trí cân bằng gia tốc bằng 0; độ lớn gia tốc cực đại khi vật ở biên.
b) VD Đ Chu kì dao động là 0,2 s.
> $\omega = \dfrac{200\pi^2}{20\pi} = 10\pi$ rad/s.
c) VD Đ Biên độ dao động là 2 cm.
> $A = \dfrac{20\pi}{10\pi} = 2$ cm.
d) VDC Đ Khi tốc độ của vật là $10\pi$ cm/s thì độ lớn gia tốc là $\sqrt{3}\pi^2$ m/s².
> $|x| = \dfrac{\sqrt{3}}{2}A = \sqrt{3}$ cm; $|a| = 100\pi^2\sqrt{3}$ cm/s².

@ Một vật dao động điều hòa theo phương trình $x = 8\cos\left(\pi t - \dfrac{2\pi}{3}\right)$ (cm).
a) TH Đ Chu kì dao động là 2 s.
> $\dfrac{2\pi}{\pi}$.
b) VD Đ Tại $t = 0$, li độ của vật là $-4$ cm.
> $8\cos\left(-\dfrac{2\pi}{3}\right)$.
c) VD S Tại $t = 0$, vật đang chuyển động theo chiều âm.
> Pha âm trong khoảng $(-\pi; 0)$: li độ đang tăng, vật đi theo chiều dương.
d) VDC S Quãng đường vật đi được trong 1,5 s đầu tiên là 24 cm.
> Pha đi từ $-\dfrac{2\pi}{3}$ đến $\dfrac{5\pi}{6}$: vật đi từ $-4$ cm ra biên 8 cm (12 cm) rồi về $-4\sqrt{3}$ cm ($8 + 4\sqrt{3}$ cm), tổng khoảng 26,9 cm.

# III
@VD Một vật dao động điều hòa với biên độ 5 cm và chu kì 0,5 s. Tốc độ trung bình của vật trong một chu kì là bao nhiêu cm/s?
= 40 cm/s
> $\dfrac{4\cdot 5}{0{,}5}$.

@VD Một vật dao động điều hòa theo phương trình $x = 6\cos(5\pi t)$ (cm). Quãng đường vật đi được trong 0,3 s đầu tiên là bao nhiêu cm?
= 18 cm
> $T = 0{,}4$ s; $0{,}3$ s $= \dfrac{3T}{4}$, xuất phát từ biên: $3A$.

@VD Một vật dao động điều hòa có tốc độ cực đại 40 cm/s và độ lớn gia tốc cực đại 4 m/s². Biên độ dao động là bao nhiêu cm?
= 4 cm
> $A = \dfrac{v_{\max}^2}{a_{\max}} = \dfrac{1600}{400}$.

@VDC Một vật dao động điều hòa với biên độ 6 cm và chu kì 1,2 s. Quãng đường nhỏ nhất vật đi được trong 0,4 s là bao nhiêu cm?
= 6 cm
> $\Delta\varphi = \dfrac{2\pi}{3}$; quãng đường nhỏ nhất khi vật đi đối xứng qua biên: $S_{\min} = 2A\left(1 - \cos\dfrac{\Delta\varphi}{2}\right) = 12\cdot\dfrac{1}{2}$.

@VDC Một vật dao động điều hòa theo phương trình $x = 10\cos\left(2\pi t + \dfrac{\pi}{3}\right)$ (cm). Kể từ $t = 0$, thời điểm vật đi qua vị trí cân bằng lần thứ 5 là bao nhiêu giây (làm tròn đến hai chữ số thập phân)?
= 2,08 s
> Lần thứ nhất tại $t = \dfrac{1}{12}$ s, mỗi nửa chu kì (0,5 s) qua thêm 1 lần: $t_5 = \dfrac{1}{12} + 4\cdot 0{,}5$.

@VDC Một vật dao động điều hòa với biên độ 8 cm. Trong một chu kì, khoảng thời gian mà li độ có độ lớn không nhỏ hơn 4 cm là 0,8 s. Chu kì dao động là bao nhiêu giây?
= 1,2 s
> $|x| \ge \dfrac{A}{2}$ chiếm $\dfrac{2}{3}$ chu kì: $T = \dfrac{0{,}8}{2/3}$.
`;export{t as default};
