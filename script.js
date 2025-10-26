document.getElementById("check-btn").addEventListener("click", function () {
    let text = document.getElementById("text-input").value;

    if (!text.trim()) {
        alert("Please input a value.");
        return;
    }

    let cleanedText = text.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
    let isPalindrome = cleanedText === cleanedText.split("").reverse().join("");

    document.getElementById("result").textContent = isPalindrome
        ? `${text} is a palindrome`
        : `${text} is not a palindrome`;
});
