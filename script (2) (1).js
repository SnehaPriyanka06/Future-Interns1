$(document).ready(function () {

```
// Smooth scroll effect
$("a").on("click", function (e) {

    let href = $(this).attr("href");

    if (href && href.startsWith("#")) {

        e.preventDefault();

        $("html, body").animate({
            scrollTop: $(href).offset().top
        }, 500);
    }
});

// Appointment form alert
$("#appointmentForm").submit(function (e) {

    e.preventDefault();

    alert("Appointment Request Submitted Successfully!");

    this.reset();
});
```

});
