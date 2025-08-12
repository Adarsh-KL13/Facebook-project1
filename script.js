$(document).ready(function () {
    $("#main-form").validate({
        rules: {
            FirstName: {
                required: true
            }
        },
        messages: {
            FirstName: {
                required: "Please enter your first name"
            }
        }
    });

    $("#SurName").focus(function () {
        let firstName = $("#FirstName").val().trim();
        if (firstName == "") {
            $("#FirstName").css("border", "1px solid red");
        }
    });

    $("#FirstName").on("input", function () {
        if ($(this).val().trim() !== "") {
            $(this).css("border", "1px solid #f2f4f7");
        }
    });

    $("#SurName").focus(function () {
    $("#FirstName").valid();  // This runs validation and shows message if invalid
});

$(document).ready(function () {
  $("#dob").datepicker({
    changeMonth: true,
    changeYear: true,
    yearRange: "1900:2025",
    dateFormat: "dd MM yy"  // You can change to "mm/dd/yy" or "yy-mm-dd"
  });
});







});
