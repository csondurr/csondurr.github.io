window.PROJECT_MATH={"engram":{"c":"\\mathbf e=\\mathbf H\\mathbf a,\\qquad a_n\\in\\mathcal A=\\{1,j,-1,-j\\}","e":["E(\\mathbf r_m)=\\sum_{n=1}^{N}h_{mn}a_n,\\qquad \\mathbf e=\\mathbf H\\mathbf a","\\mathbf a^\\star=\\arg\\min_{\\mathbf a\\in\\mathcal A^N}\\left\\|\\mathbf W(\\mathbf H\\mathbf a-\\mathbf d)\\right\\|_2^2+\\lambda\\left\\|\\mathbf S\\mathbf H\\mathbf a\\right\\|_2^2","\\rho(\\mathbf a,\\mathbf b)=\\frac{\\left|\\mathbf a^{H}\\mathbf b\\right|}{\\|\\mathbf a\\|_2\\,\\|\\mathbf b\\|_2},\\qquad m=\\rho_{\\rm stored}-\\max_i\\rho_{{\\rm unseen},i}","G_f=10\\log_{10}\\!\\left(\\frac{P_{\\rm focus}}{P_{\\rm ref}}\\right),\\qquad A_{-3{\\rm dB}}=\\int_{\\Omega}\\mathbf 1\\!\\left\\{P(\\mathbf r)\\ge \\frac{P_{\\max}}{2}\\right\\}\\,{\\rm d}A"]},"genesis-dsp":{"c":"r[n]=\\mathcal C\\!\\left\\{\\mu u[n]+\\nu u^{*}[n]+d\\right\\}+w[n],\\quad u[n]=e^{j(2\\pi\\Delta f n/F_s+\\phi_0)}(h*s)[n-\\tau]","e":["r[n]=\\mathcal C\\!\\left\\{e^{j(2\\pi\\Delta f n/F_s+\\phi_0)}(h*s)[n-\\tau]+d\\right\\}+w[n]","y[n]=r[n]e^{-j2\\pi\\widehat{\\Delta f}\\,n/F_s},\\qquad \\varepsilon_f=\\Delta f-\\widehat{\\Delta f}","H_{\\rm DC}(z)=\\frac{1-z^{-1}}{1-rz^{-1}},\\qquad y[n]=x[n]-x[n-1]+r\\,y[n-1],\\quad |r|<1","{\\rm NMSE}=\\frac{\\sum_n|y[n]-s[n]|^2}{\\sum_n|s[n]|^2},\\qquad {\\rm EVM}_{\\rm rms}=100\\sqrt{{\\rm NMSE}}\\ \\%","q(x)=2^{-F}\\,{\\rm sat}\\!\\left({\\rm round}(2^F x)\\right),\\qquad {\\rm SQNR}_{\\rm ideal}\\approx 6.02B+1.76\\ {\\rm dB}"]},"microwave-signal-loss-prediction":{"c":"\\widehat L_{t+1}=\\beta_0+\\mathbf x_t^{T}\\boldsymbol\\beta","e":["P_r[{\\rm dBm}]=P_t+G_t+G_r-L_{\\rm FS}-L_{\\rm atm}-L_{\\rm misc}","\\widehat L_{t+1}=\\beta_0+\\mathbf x_t^{T}\\boldsymbol\\beta,\\qquad \\widehat{\\boldsymbol\\beta}=(\\mathbf X^{T}\\mathbf X)^{-1}\\mathbf X^{T}\\mathbf y","\\mathbf x_t=[R_t,T_t,W_t,L_t,R_{t-1},L_{t-1},\\ldots]^{T},\\qquad y_t=L_{t+1}","{\\rm MAE}=\\frac1N\\sum_i|e_i|,\\quad {\\rm RMSE}=\\sqrt{\\frac1N\\sum_i e_i^2},\\quad R^2=1-\\frac{\\sum_i e_i^2}{\\sum_i(y_i-\\bar y)^2}","{\\rm VIF}_j=\\frac{1}{1-R_j^2}"]},"csrr-microwave-dielectric-sensor":{"c":"f_r\\approx\\frac{1}{2\\pi\\sqrt{L_r(C_r+C_{\\rm sample})}}","e":["f_r\\approx\\frac{1}{2\\pi\\sqrt{L_r(C_r+C_{\\rm sample})}}","\\frac{\\Delta f}{f_0}\\approx-\\frac12\\,\\frac{\\int_{V_s}\\Delta\\varepsilon\\,|\\mathbf E|^2\\,{\\rm d}V}{\\int_V\\left(\\varepsilon|\\mathbf E|^2+\\mu|\\mathbf H|^2\\right){\\rm d}V}","Q_L=\\frac{f_r}{BW_{-3{\\rm dB}}}","S_{21}(f)=\\left.\\frac{b_2}{a_1}\\right|_{a_2=0},\\qquad D_{\\rm notch}=20\\log_{10}|S_{21}(f_r)|","\\widehat{\\varepsilon}_r(\\mathbf x)=\\frac1B\\sum_{b=1}^{B}T_b(\\mathbf x)"]},"gps-receiver-rtl-sdr":{"c":"R(\\tau,f_D)=\\sum_n r[n]\\,c^{*}[n-\\tau]\\,e^{-j2\\pi f_D n/F_s}","e":["R(\\tau,f_D)=\\sum_n r[n]\\,c^{*}[n-\\tau]\\,e^{-j2\\pi f_D n/F_s}","e_{\\rm PLL}=\\operatorname{atan2}(Q_P,I_P),\\qquad e_{\\rm DLL}=\\frac{|E|-|L|}{|E|+|L|}","\\rho_i=\\|\\mathbf r-\\mathbf s_i\\|_2+c(\\delta t_r-\\delta t_i)+I_i+T_i+\\varepsilon_i","\\Delta\\mathbf x=(\\mathbf G^{T}\\mathbf W\\mathbf G)^{-1}\\mathbf G^{T}\\mathbf W(\\boldsymbol\\rho-\\widehat{\\boldsymbol\\rho}),\\qquad \\mathbf x_{k+1}=\\mathbf x_k+\\Delta\\mathbf x","\\mathbf Q=(\\mathbf G^{T}\\mathbf G)^{-1},\\qquad {\\rm PDOP}=\\sqrt{Q_{xx}+Q_{yy}+Q_{zz}}"]},"luxmeter":{"c":"\\widehat E=g(V_{\\rm ADC};\\boldsymbol\\theta),\\qquad V_{\\rm ADC}=\\frac{N_{\\rm ADC}}{2^B-1}V_{\\rm ref}","e":["V_{\\rm ADC}=\\frac{N_{\\rm ADC}}{2^B-1}\\,V_{\\rm ref}","V_{\\rm out}=V_{\\rm CC}\\frac{R_{\\rm fixed}}{R_{\\rm fixed}+R_{\\rm sensor}}\\qquad {\\rm or}\\qquad I_{\\rm photo}=S_{\\lambda}E_e","\\widehat E=g(V_{\\rm ADC};\\boldsymbol\\theta),\\qquad \\boldsymbol\\theta^{\\star}=\\arg\\min_{\\boldsymbol\\theta}\\sum_i w_i\\left[E_{i,{\\rm ref}}-g(V_i;\\boldsymbol\\theta)\\right]^2","\\bar y[n]=\\frac1M\\sum_{k=0}^{M-1}y[n-k]","u_E^2\\approx\\left(\\frac{\\partial g}{\\partial V}\\right)^2u_V^2+\\sum_j\\left(\\frac{\\partial g}{\\partial \\theta_j}\\right)^2u_{\\theta_j}^2"]},"100wpa":{"c":"P_{\\rm out}=\\frac{1}{N}\\left|\\sum_{k=1}^{N}\\sqrt{P_k}\\,e^{j\\phi_k}\\right|^2,\\qquad {\\rm PAE}=\\frac{P_{\\rm out}-P_{\\rm in}}{P_{\\rm DC}}","e":["G_P=\\frac{P_{\\rm out}}{P_{\\rm in}},\\qquad {\\rm PAE}=100\\,\\frac{P_{\\rm out}-P_{\\rm in}}{P_{\\rm DC}}\\ \\%","Z_{L,{\\rm opt}}(P,f)=\\arg\\max_Z\\left\\{P_{\\rm out}(Z)\\;|\\;{\\rm PAE,\\ gain,\\ voltage/current\\ limits\\ acceptable}\\right\\}","P_{\\Sigma}=\\frac1N\\left|\\sum_{k=1}^{N}\\sqrt{P_k}\\,e^{j\\phi_k}\\right|^2,\\qquad \\eta_{\\rm comb}=\\frac{P_{\\rm out,total}}{\\sum_k P_{{\\rm out},k}}","\\Gamma=\\frac{Z-Z_0}{Z+Z_0},\\quad {\\rm VSWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|},\\quad K=\\frac{1-|S_{11}|^2-|S_{22}|^2+|\\Delta|^2}{2|S_{12}S_{21}|},\\quad \\Delta=S_{11}S_{22}-S_{12}S_{21}","T_j=T_a+P_{\\rm diss}\\left(\\theta_{JC}+\\theta_{CS}+\\theta_{SA}\\right)"]},"cem-computable-electromagnetic-medium":{"c":"\\widehat{\\mathbf y}[n]=\\mathbf W_{\\rm out}\\,\\boldsymbol\\phi(\\mathbf y[n],\\mathbf y[n-1],\\ldots)","e":["y_m[n]=\\sum_{\\ell=0}^{L_h-1}h_m[\\ell]\\,u[n-\\ell]+v_m[n]","\\mathbf x[n]=\\boldsymbol\\phi\\!\\left([y_1[n],\\ldots,y_M[n],y_1[n-1],\\ldots]^{T}\\right)","\\mathbf W_{\\rm out}=\\mathbf Y\\mathbf X^{T}\\left(\\mathbf X\\mathbf X^{T}+\\lambda\\mathbf I\\right)^{-1}","{\\rm MC}=\\sum_k{\\rm MC}_k,\\qquad {\\rm MC}_k=\\frac{{\\rm cov}^2(u[n-k],\\widehat u_k[n])}{{\\rm var}(u)\\,{\\rm var}(\\widehat u_k)}","r_{\\rm eff}=\\exp\\!\\left(-\\sum_i p_i\\ln p_i\\right),\\qquad p_i=\\frac{\\sigma_i}{\\sum_j\\sigma_j}"]},"entropy-vna":{"c":"\\mathbf R_y=\\mathbf H\\mathbf R_x\\mathbf H^{H}+\\mathbf R_n","e":["\\mathbf R_y=\\mathbf H\\mathbf R_x\\mathbf H^{H}+\\mathbf R_n","\\operatorname{vec}(\\mathbf R_y-\\mathbf R_n)=\\left(\\mathbf H^{*}\\otimes\\mathbf H\\right)\\operatorname{vec}(\\mathbf R_x)","H(f)=A(f)e^{-j2\\pi f\\tau},\\qquad \\widehat\\tau=-\\frac{1}{2\\pi}\\frac{{\\rm d}}{{\\rm d}f}\\angle H(f)","\\begin{bmatrix}b_1\\\\b_2\\end{bmatrix}=\\begin{bmatrix}S_{11}&S_{12}\\\\S_{21}&S_{22}\\end{bmatrix}\\begin{bmatrix}a_1\\\\a_2\\end{bmatrix}","\\mathbf y_q[n]=e^{j(2\\pi\\Delta f\\,t_{q,n}+\\phi_q)}\\,\\mathbf H\\mathbf x_q[n]+\\mathbf v_q[n]"]},"lpda-antenna":{"c":"L_{n+1}=\\tau L_n,\\qquad R_{n+1}=\\tau R_n,\\qquad 0<\\tau<1","e":["L_{n+1}=\\tau L_n,\\qquad R_{n+1}=\\tau R_n,\\qquad 0<\\tau<1","\\sigma=\\frac{s_n}{2L_n},\\qquad \\alpha=\\tan^{-1}\\!\\left(\\frac{1-\\tau}{4\\sigma}\\right)","2L_n\\approx\\frac{\\lambda}{2}\\quad{\\rm for\\ elements\\ in\\ the\\ active\\ region}","\\Gamma=\\frac{Z_{\\rm in}-Z_0}{Z_{\\rm in}+Z_0},\\qquad {\\rm VSWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|}","G_{\\rm realized}=D\\,\\eta_{\\rm rad}\\left(1-|\\Gamma|^2\\right)"]},"morpheus":{"c":"\\mathbf d=(\\mathbf S_v-\\mathbf S_p)\\mathbf a,\\qquad \\mathbf G\\mathbf u\\approx\\mathbf d","e":["\\mathbf d=(\\mathbf S_v-\\mathbf S_p)\\mathbf a","\\mathbf y=\\mathbf G\\mathbf u+\\mathbf S_p\\mathbf a,\\qquad {\\rm target:}\\ \\mathbf G\\mathbf u\\approx\\mathbf d","\\mathbf u_{\\lambda}=\\left(\\mathbf G^{H}\\mathbf W\\mathbf G+\\lambda\\mathbf R\\right)^{-1}\\mathbf G^{H}\\mathbf W\\mathbf d","\\mathbf G=\\mathbf U\\boldsymbol\\Sigma\\mathbf V^{H},\\qquad \\kappa=\\frac{\\sigma_{\\max}}{\\sigma_{\\min}}","q(u_i)=\\arg\\min_{c\\in\\mathcal C}|u_i-c|^2,\\qquad \\mathcal C=\\{{\\rm OFF}\\}\\cup\\{A_k e^{j\\phi_m}\\}"]},"rf-filter-ai-synthesizer":{"c":"\\mathbf x(f)=\\begin{bmatrix}20\\log_{10}|H(f)|\\\\{\\rm unwrap}(\\angle H(f))\\end{bmatrix}\\xrightarrow{\\rm 1D\\ CNN}[\\widehat f_c,\\widehat{BW}]^{T}","e":["\\Omega=\\frac{f-f_c}{BW},\\qquad H(f)=\\left(1+j\\Omega\\right)^{-5}","\\mathbf x(f)=\\begin{bmatrix}20\\log_{10}|H(f)|\\\\{\\rm unwrap}(\\arg H(f))\\end{bmatrix}","z_q[k]=\\sigma\\!\\left(b_q+\\sum_c\\sum_m w_{q,c}[m]\\,x_c[k-m]\\right)","J=\\frac1N\\sum_{i=1}^{N}\\|\\widehat{\\mathbf y}_i-\\mathbf y_i\\|_2^2,\\qquad \\mathbf y=\\begin{bmatrix}(f_c-\\mu_f)/s_f\\\\(BW-\\mu_B)/s_B\\end{bmatrix}","{\\rm MAE}_{f_c}[{\\rm MHz}]=1000\\,s_f\\,\\operatorname{mean}\\!\\left|\\widehat e_{f_c,{\\rm norm}}\\right|"]},"rfshield-lpf":{"c":"\\mathbf T_{\\rm total}=\\prod_k\\mathbf T_k,\\qquad S_{21}=\\frac{2}{A+B/Z_0+C Z_0+D}","e":["|H(j\\Omega)|^2=\\frac{1}{1+\\varepsilon^2T_n^2(\\Omega)}","L_k=\\frac{g_kZ_0}{\\omega_c},\\qquad C_k=\\frac{g_k}{Z_0\\omega_c}","\\mathbf T_{\\rm total}=\\prod_k\\mathbf T_k=\\begin{bmatrix}A&B\\\\C&D\\end{bmatrix},\\qquad S_{21}=\\frac{2}{A+B/Z_0+C Z_0+D}","Z_0\\approx\\frac{60}{\\sqrt{\\varepsilon_{\\rm eff}}}\\ln\\!\\left(\\frac{8h}{w}+\\frac{w}{4h}\\right),\\qquad \\frac{w}{h}\\le1","\\widehat P_{\\rm pass}=\\frac1N\\sum_{i=1}^{N}\\mathbf 1\\!\\left\\{{\\rm IL}_i,{\\rm RL}_i,A_i\\ {\\rm satisfy\\ all\\ gates}\\right\\}"]},"spectra-stm32":{"c":"T_i=\\mu_i+\\max(k\\sigma_i,m_{\\min}),\\qquad A={\\rm clip}\\!\\left(\\sum_j w_j e_j,0,100\\right)","e":["\\mu_n=\\mu_{n-1}+\\frac{x-\\mu_{n-1}}{n},\\qquad M_{2,n}=M_{2,n-1}+(x-\\mu_{n-1})(x-\\mu_n)","T_i=\\mu_i+\\max(k\\sigma_i,m_{\\min})","O_i[n]=(1-\\alpha)O_i[n-1]+\\alpha\\,\\mathbf 1\\!\\{x_i[n]>T_{i,{\\rm occ}}\\}","A={\\rm clip}\\!\\left(\\sum_jw_je_j,0,100\\right)","C=C_{\\rm base}\\,q_{\\rm maturity}\\,q_{\\rm valid}\\,q_{\\rm health}\\,q_{\\rm agreement}"]},"solar-power-generation":{"c":"P_{\\rm PV}=V_{\\rm PV}I_{\\rm PV},\\qquad \\left.\\frac{{\\rm d}P}{{\\rm d}V}\\right|_{\\rm MPP}=0","e":["I=I_{\\rm ph}-I_0\\!\\left[\\exp\\!\\left(\\frac{V+IR_s}{nV_T}\\right)-1\\right]-\\frac{V+IR_s}{R_{\\rm sh}}","P=VI,\\qquad \\frac{{\\rm d}P}{{\\rm d}V}=I+V\\frac{{\\rm d}I}{{\\rm d}V}=0\\quad{\\rm at\\ MPP}","V_{\\rm out}=D\\,V_{\\rm in}\\ {\\rm (buck)},\\qquad V_{\\rm out}=\\frac{V_{\\rm in}}{1-D}\\ {\\rm (boost)}","\\Delta I_L\\approx\\frac{V_LD}{Lf_s},\\qquad \\Delta V_{\\rm out}\\approx\\frac{\\Delta I_L}{8Cf_s}","\\eta=\\frac{P_{\\rm out}}{P_{\\rm in}},\\qquad T_j=T_a+P_{\\rm loss}\\theta_{JA},\\qquad E=\\int P_{\\rm out}(t)\\,{\\rm d}t"]},"vanta":{"c":"y=a_1x+a_3|x|^2x+a_5|x|^4x+\\cdots","e":["y=a_1x+a_3|x|^2x+a_5|x|^4x+\\cdots","f_{{\\rm IM3},L}=2f_1-f_2,\\qquad f_{{\\rm IM3},U}=2f_2-f_1","{\\rm OIP3}\\approx P_{{\\rm out,tone}}+\\frac{\\Delta}{2},\\qquad {\\rm IIP3}={\\rm OIP3}-G","\\mathbf z_k=[P_k(B_1),\\ldots,P_k(B_q),{\\rm IM3/fund},NF,\\Delta f,DC,\\ldots]^T","J=\\frac{{\\rm tr}(\\mathbf S_{\\rm between})}{{\\rm tr}(\\mathbf S_{\\rm within})},\\qquad \\mathbf S_{\\rm within}=\\sum_k\\sum_i(\\mathbf z_{k,i}-\\boldsymbol\\mu_k)(\\mathbf z_{k,i}-\\boldsymbol\\mu_k)^T"]},"vivaldi-antenna-balun":{"c":"\\Delta\\phi=\\frac{2\\pi d}{\\lambda}\\sin\\theta+\\phi_{\\rm cal}\\pmod{2\\pi}","e":["y(x)=c_1e^{Rx}+c_2","S_{11}=\\left.\\frac{b_1}{a_1}\\right|_{a_2=0},\\qquad {\\rm VSWR}=\\frac{1+|S_{11}|}{1-|S_{11}|}","V_{\\rm diff}=V_+-V_-,\\qquad V_{\\rm cm}=\\frac{V_++V_-}{2},\\qquad {\\rm CMRR}=20\\log_{10}\\left|\\frac{V_{\\rm diff}}{V_{\\rm cm}}\\right|","\\Delta\\phi=\\frac{2\\pi d}{\\lambda}\\sin\\theta+\\phi_{\\rm cal}\\pmod{2\\pi}","G_{\\rm realized}=\\frac{4\\pi A_e}{\\lambda^2}\\left(1-|\\Gamma|^2\\right),\\qquad A_e=\\eta_{\\rm ap}A_{\\rm phys}"]},
  "passbridge": {
  "c": "P_r=\\frac{\\mathrm{EIRP}\\,G_r\\lambda_0^2\\sigma_b}{(4\\pi)^3 R_1^2 R_2^2 L_{\\rm ext}}",
  "e": [
    "\\lambda_0=\\frac{c}{f}\\approx54.51\\,\\mathrm{mm}\\quad(f=5.5\\,\\mathrm{GHz})",
    "\\delta=\\frac{1}{\\sqrt{\\pi f\\mu\\sigma}}",
    "\\sigma_b=4\\pi\\left(|E_\\phi|^2+|E_\\theta|^2\\right)",
    "P_r=\\frac{\\mathrm{EIRP}\\,G_r\\lambda_0^2\\sigma_b}{(4\\pi)^3 R_1^2 R_2^2 L_{\\rm ext}}",
    "p=\\frac{1}{2}\\rho_{\\rm air}C_f V^2",
    "R_{\\rm OFDM}=F_s\\frac{N_d\\log_2 M}{N_{\\rm FFT}+N_{\\rm CP}}=26\\,\\mathrm{Mbit/s}"
  ]
},
  "half-wave-dipole-antenna": {
  "c": "\\Gamma=\\frac{Z_{\\rm in}-Z_0}{Z_{\\rm in}+Z_0},\\quad Z_0=50\\,\\Omega",
  "e": [
    "\\lambda_0=\\frac{c}{f}",
    "\\Gamma=\\frac{Z_{\\rm in}-Z_0}{Z_{\\rm in}+Z_0},\\quad S_{11,\\rm dB}=20\\log_{10}|\\Gamma|",
    "\\mathrm{VSWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|}",
    "G_{\\rm realized}=D\\,\\eta_{\\rm total}"
  ]
},
"vhf-uhf-15w-pa":{
  "c":"{\\rm PAE}=\\frac{P_{\\rm out}-P_{\\rm in}}{P_{\\rm DC}}\\times 100\\%,\\qquad K=\\frac{1-|S_{11}|^2-|S_{22}|^2+|\\Delta|^2}{2|S_{12}S_{21}|}>1",
  "e":[
    "G_P=\\frac{P_{\\rm out}}{P_{\\rm in}},\\qquad {\\rm PAE}=\\frac{P_{\\rm out}-P_{\\rm in}}{P_{\\rm DC}}\\times 100\\%",
    "K=\\frac{1-|S_{11}|^2-|S_{22}|^2+|\\Delta|^2}{2|S_{12}S_{21}|}>1,\\qquad |\\Delta|<1",
    "V_{d,{\\rm peak}}<V_{DSS,{\\rm max}},\\qquad I_{d,{\\rm peak}}<I_{D,{\\rm max}}",
    "T_j=T_a+P_{\\rm diss}(\\theta_{JC}+\\theta_{CS}+\\theta_{SA})"
  ]
},
"minibda-rf-r2":{
  "c":"F_{\\rm total}=F_1+\\frac{F_2-1}{G_1}+\\cdots+\\frac{F_N-1}{\\prod_{k=1}^{N-1}G_k},\\qquad L_{\\rm iso}>G_{\\rm BDA}+M_{\\rm stab}",
  "e":[
    "F_{\\rm total}=F_1+\\frac{F_2-1}{G_1}+\\frac{F_3-1}{G_1G_2}+\\cdots+\\frac{F_N-1}{\\prod_{k=1}^{N-1}G_k}",
    "P_{\\rm PA,peak}\\approx P_{\\rm out,avg}+L_{\\rm output}+{\\rm PAPR}",
    "L_{\\rm iso}>G_{\\rm BDA}+M_{\\rm stability}",
    "P_{\\rm bias,typ}\\approx 3\\times 1.43\\,{\\rm A}\\times 5\\,{\\rm V}\\approx 21.5\\,{\\rm W}"
  ]
},
"uwb-drgh-218":{
  "c":"\\cot\\!\\left(k_c\\frac{a-s}{2}\\right)-\\frac{b}{d}\\tan\\!\\left(k_c\\frac{s}{2}\\right)-\\frac{B_c}{Y_{01}}=0,\\qquad \\eta_{\\rm tot}=\\eta_{\\rm rad}\\left(1-|S_{11}|^2\\right)",
  "e":[
    "\\cot\\!\\left(k_c\\frac{a-s}{2}\\right)-\\frac{b}{d}\\tan\\!\\left(k_c\\frac{s}{2}\\right)-\\frac{B_c}{Y_{01}}=0",
    "Z_0(f)=\\frac{Z_\\infty}{\\sqrt{1-(f_{c,10}/f)^2}},\\qquad Z_{\\rm coax}=\\frac{60}{\\sqrt{\\varepsilon_r}}\\ln\\!\\left(\\frac{D_{\\rm out}}{d_{\\rm in}}\\right)=50.01\\,\\Omega",
    "y(z)=\\frac{d_{\\rm gap}}{2}+a_1\\left(e^{R_{\\rm exp}z}-1\\right)+a_2 z,\\qquad 0\\le z\\le 120\\,{\\rm mm}",
    "G_{\\rm realized}=D\\,\\eta_{\\rm rad}\\left(1-|S_{11}|^2\\right),\\qquad s_E=\\frac{B_{\\rm ap}^2}{8\\lambda L_{\\rm flare}}",
    "R_{s,{\\rm eff}}=\\sqrt{\\frac{\\pi f\\mu_0}{\\sigma}}\\left[1+\\frac{2}{\\pi}\\arctan\\!\\left(1.4\\left(\\frac{R_a}{\\delta}\\right)^2\\right)\\right]"
  ]
},
"openvnf-18g":{
  "c":"f_{{\\rm SRF,diff}}\\approx\\frac{c_0}{2\\pi D\\sqrt{\\varepsilon_{\\rm eff}}}\\approx 22.0\\,{\\rm GHz},\\qquad |S_{E_z,H_d}|\\le -60.98\\,{\\rm dB}",
  "e":[
    "H_d(\\omega)=\\frac{j\\omega\\mu_0 A}{1+j(f/f_c)-(f/f_{{\\rm SRF,diff}})^2},\\qquad f_{{\\rm SRF,diff}}=2f_{{\\rm SRF,SE}}\\approx\\frac{c_0}{2\\pi D\\sqrt{\\varepsilon_{\\rm eff}}}",
    "k_r=1+\\frac{2}{\\pi}\\arctan\\!\\left(1.4\\left(\\frac{R_q}{\\delta_{\\rm Cu}}\\right)^2\\right)=1.8333,\\qquad \\sigma_{\\rm eff}=\\frac{\\sigma_{\\rm Cu}}{k_r^2}=1.726\\times 10^7\\,{\\rm S/m}",
    "S_{d1}=\\frac{S_{31}-S_{41}}{\\sqrt{2}},\\qquad S_{E_z,H_d}=\\frac{S_{53}-S_{54}}{\\sqrt{2}}\\le -60.98\\,{\\rm dB}",
    "{\\rm ESR}_H(f)=20\\log_{10}\\!\\left|\\frac{S_{d1}(0^\\circ)}{S_{d1}(90^\\circ)}\\right|,\\qquad \\frac{\\|\\delta\\mathbf{x}\\|}{\\|\\mathbf{x}\\|}\\le\\kappa(\\mathbf{C})\\frac{\\|\\delta\\mathbf{V}\\|}{\\|\\mathbf{V}\\|}\\;(\\kappa=1.0592)",
    "u_c=\\sqrt{\\sum_i u_i^2},\\qquad U(k=2)=\\pm 1.31\\,{\\rm dB}\\;(\\le 6\\,{\\rm GHz}),\\;\\pm 2.37\\,{\\rm dB}\\;(6\\text{--}18\\,{\\rm GHz})"
  ]
},
"lband-antenna":{
  "c":"{\\rm FBW}_{\\pm 90^\\circ}\\approx\\frac{2\\pi h_{\\rm amc}}{\\lambda_0}=32.4\\%,\\qquad G_{\\rm RHCP}=8.92\\text{--}9.99\\,{\\rm dBic}",
  "e":[
    "L_{\\rm amc}=\\mu_0 h_{\\rm amc}=12.3\\,{\\rm nH},\\qquad f_0=\\frac{1}{2\\pi\\sqrt{L_{\\rm amc}C_{\\rm gap}}}=1.626\\,{\\rm GHz}",
    "D_{\\max}=\\frac{4\\pi A}{\\lambda_0^2}=10.13\\,{\\rm dBi}\\;(@\\,1.615\\,{\\rm GHz},\\;A=168\\times 168\\,{\\rm mm}^2)",
    "E_{\\rm RHCP}=\\frac{E_\\theta+jE_\\phi}{\\sqrt{2}},\\qquad {\\rm AR}_{\\rm dB}=20\\log_{10}\\!\\left(\\frac{|E_{\\rm RHCP}|+|E_{\\rm LHCP}|}{||E_{\\rm RHCP}|-|E_{\\rm LHCP}||}\\right)",
    "\\eta_{\\rm rad}=\\frac{P_{\\rm rad}}{P_{\\rm acc}}=90.6\\text{--}94.2\\%,\\qquad \\left|\\frac{P_{\\rm acc}-P_{\\rm rad}-P_{\\rm loss}}{P_{\\rm acc}}\\right|\\le 0.08\\%",
    "G_{\\rm sys}=G_{\\rm core}-{\\rm IL}_{\\rm feed}=7.59\\text{--}8.66\\,{\\rm dBic}\\;({\\rm IL}_{\\rm feed}=1.33\\,{\\rm dB})"
  ]
},
"quad-port-multi-band-rhcp-gnss-antenna":{
  "c":"S_{{\\rm act},1}(f)=S_{11}-jS_{21}-S_{31}+jS_{41}\\le -17.81\\,{\\rm dB},\\qquad {\\rm BW}_{-15\\,{\\rm dB}}=666\\,{\\rm MHz}",
  "e":[
    "Z_{\\rm bottom}=\\frac{Z_{0,{\\rm RG179}}^2}{Z_{\\rm ant}}=\\frac{75^2}{105\\text{--}114\\,\\Omega}=49.3\\text{--}53.6\\,\\Omega\\;(@\\,L_{\\rm coax}=42\\,{\\rm mm}\\approx\\lambda_g/4)",
    "L_{\\rm EBG}=\\mu_0 h_{\\rm EBG}=12.57\\,{\\rm nH}\\;(h_{\\rm EBG}=10.0\\,{\\rm mm},\\;16\\times{\\rm M3\\;brass\\;vias})",
    "\\eta_{\\rm rad}=95.6\\text{--}96.7\\%,\\qquad \\eta_{\\rm tot}=\\eta_{\\rm rad}(1-|S_{\\rm act}|^2)=94.0\\text{--}96.6\\%",
    "{\\rm VSWR}_{\\rm act}=\\frac{1+|S_{\\rm act}|}{1-|S_{\\rm act}|}=1.088\\text{--}1.295\\;(1.164\\text{--}1.610\\,{\\rm GHz})"
  ]
},
"serrated-yagi-uda":{
  "c":"v_p<c_0\\implies L_{\\rm 146}=74.2\\,{\\rm cm}\\;(-23\\%\\;{\\rm wingspan}),\\qquad G_{\\rm 146/435}=8.33\\,/\\,6.34\\,{\\rm dBi}",
  "e":[
    "\\beta L=\\frac{\\omega}{v_p}L,\\qquad g_{\\rm slot}=6.0\\,{\\rm mm}\\gg h_{\\rm FR4}=1.6\\,{\\rm mm}\\implies \\eta_{\\rm rad,146}=92.54\\%",
    "|S_{21}|_{146/435}=-77.9\\,{\\rm dB}\\;/\\;-74.4\\,{\\rm dB}\\;({\\rm 90^\\circ\\;orthogonal\\;Cross\\text{-}PCB\\;isolation})",
    "{\\rm BW}_{146}=5.5\\,{\\rm MHz}\\;(S_{11}=-20.31\\,{\\rm dB}),\\qquad {\\rm BW}_{435}=18.0\\,{\\rm MHz}",
    "\\tau_{\\rm wrist}\\approx 0.1\\,{\\rm N\\cdot m}\\;({\\rm CG\\;pistol\\;grip\\;@\\;}x=305\\text{--}355\\,{\\rm mm},\\;m\\approx 415\\,{\\rm g})"
  ]
}
};
