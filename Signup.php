
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Signup - Girls Hostel</title>
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Bootstrap Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

<style>

/* BODY */
body{
    margin:0;
    font-family:'Segoe UI', sans-serif;
    overflow:hidden;
}

/* NAVBAR */
.navbar{
    background:rgba(0,0,0,0.7);
    position:fixed;
    width:100%;
    top:0;
    z-index:10;
}

.navbar-brand{
    color:#fff !important;
    font-weight:600;
}

.nav-link{
    color:#ddd !important;
}

.nav-link:hover,
.nav-link.active{
    color:#60a5fa !important;
}

/* SIGNUP BUTTON */
.signup-btn{
    background:#60a5fa;
    color:#000 !important;
    padding:6px 15px;
    border-radius:20px;
    font-weight:600;
}

.signup-btn:hover{
    background:#3b82f6;
    color:#000 !important;
}

/* BACKGROUND */
.bg-blur{
    position:fixed;
    width:100%;
    height:100%;
    overflow:hidden;
    z-index:0;
}

.bg-blur::before{
    content:"";
    position:absolute;
    top:-40px;
    left:-40px;
    width:calc(100% + 80px);
    height:calc(100% + 80px);

    background:url('image/card2.jpg') center/cover no-repeat;

    filter:blur(14px);
    transform:scale(1.1);
}

/* OVERLAY */
.overlay{
    position:fixed;
    width:100%;
    height:100%;
    background:rgba(0,0,0,0.45);
    z-index:1;
}

/* SIGNUP BOX GLASS EFFECT */
.signup-box{
    position:absolute;
    top:55%;
    left:50%;
    transform:translate(-50%,-50%);
    z-index:2;

    width:90%;
    max-width:430px;

    padding:35px;

    background:rgba(255,255,255,0.12);

    border:1px solid rgba(255,255,255,0.2);

    backdrop-filter:blur(18px);
    -webkit-backdrop-filter:blur(18px);

    border-radius:20px;

    box-shadow:0 8px 32px rgba(0,0,0,0.35);
}

.signup-box h2{
    text-align:center;
    margin-bottom:20px;
    color:#fff;
    font-weight:700;
}

/* INPUTS */
.form-control{
    margin-bottom:15px;
    border-radius:12px;
    height:48px;

    background:rgba(255,255,255,0.15);
    border:1px solid rgba(255,255,255,0.2);

    color:#fff;
}

.form-control::placeholder{
    color:#eee;
}

.form-control:focus{
    background:rgba(255,255,255,0.2);
    color:#fff;
    box-shadow:none;
    border-color:#60a5fa;
}

/* SIGNUP BUTTON */
.signup-btn{
    background:#60a5fa;
    color:#000 !important;
    padding:6px 15px;
    border-radius:20px;
    font-weight:600;
    display:inline-block;
}

.signup-btn:hover{
    background:#3b82f6;
    color:#000 !important;
}
/* MESSAGE */
#topMsg{
    position:absolute;
    top:12%;
    left:50%;
    transform:translateX(-50%);

    padding:12px 25px;
    border-radius:8px;

    font-weight:600;
    display:none;

    background:#16a34a;
    color:white;

    z-index:9999;
}
.top-success{
    background:#16a34a !important;
    color:#fff;
}

.top-error{
    background:#dc2626 !important;
    color:#fff;
}

.password-box{
    position: relative;
}

.password-box .form-control{
    padding-right: 45px;
}

.togglePassword{
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    color: #fff;
    font-size: 18px;
}

/* DROPDOWN */
.dropdown-menu{
    border-radius:10px;
    padding:10px 0;
}

.dropdown-item{
    font-weight:500;
}

.dropdown-item:hover{
    background:#60a5fa;
    color:#000;
}

/* LOGIN TEXT */
.login-text{
    text-align:center;
    margin-top:15px;
    color:#fff;
}

.login-text a{
    color:#60a5fa;
    text-decoration:none;
    font-weight:600;
}

</style>
</head>

<body>

<!-- NAVBAR -->
<nav class="navbar navbar-expand-lg">

<div class="container">

<a class="navbar-brand" href="index.html">
Girls Hostel
</a>

<button class="navbar-toggler text-white"
data-bs-toggle="collapse"
data-bs-target="#menu">
☰
</button>

<div class="collapse navbar-collapse justify-content-end" id="menu">

<ul class="navbar-nav ms-auto gap-3">

<li class="nav-item">
<a class="nav-link" href="index.html">Home</a>
</li>

<li class="nav-item">
<a class="nav-link" href="rooms.html">Rooms</a>
</li>

<li class="nav-item">
<a class="nav-link" href="booking.html">Booking</a>
</li>

<li class="nav-item">
<a class="nav-link" href="hostels.html">ALL Hostels</a>
</li>

<li class="nav-item" id="loginNav">
<a class="nav-link" href="login.html">
Login
</a>
</li>

<li class="nav-item" id="signupNav">

<button type="submit" class="btn btn-primary w-100 btn-signup">
Signup
</button>
</li>

<!-- PROFILE -->
</li>
<li class="nav-item dropdown" id="profileNav" style="display:none;">
    
    <a class="nav-link dropdown-toggle" href="#" id="profileDropdown" role="button" data-bs-toggle="dropdown">
        👤 <span id="navUserName">User</span>
    </a>

    <ul class="dropdown-menu dropdown-menu-end">
       <li><a class="dropdown-item" href="profile.html">My Profile</a></li>
        <li><hr class="dropdown-divider"></li>
        <li><a class="dropdown-item text-danger" href="#" onclick="logout()">Logout</a></li>
</li>
<li class="nav-item" id="logoutNav" style="display:none;">
</li>

</ul>
</ul>

</div>
</div>
</nav>

<!-- MESSAGE -->
<div id="topMsg"></div>

<!-- BACKGROUND -->
<div class="bg-blur"></div>
<div class="overlay"></div>

<!-- SIGNUP FORM -->
<div class="signup-box">

<h2>Create Account</h2>
<form id="signupForm">
<input type="text" id="signupName"
class="form-control"
placeholder="Full Name">

<input type="email"id="signupEmail"
class="form-control"
placeholder="Email">

<input type="text"id="signupPhone" 
class="form-control"
placeholder="Phone Number">


<!-- PASSWORD -->
<div class="password-box">
  <input type="password" id="signupPassword" class="form-control" placeholder="Password">

  <span class="togglePassword" id="togglePassword">
    <i class="bi bi-eye-fill"></i>
  </span>
</div>

<!-- CONFIRM PASSWORD -->
<div class="password-box">
  <input type="password" id="signupConfirm" class="form-control" placeholder="Confirm Password">

  <span class="togglePassword" id="togglePassword2">
    <i class="bi bi-eye-fill"></i>
  </span>
</div>
<button class="btn btn-primary w-100 btn-signup">
Signup
</button>

</form>

<p class="login-text">
Already have an account?
<a href="login.html">Login</a>
</p>

</div>

<!-- Bootstrap -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>




<script src="script.js"></script>

</body>
</html>