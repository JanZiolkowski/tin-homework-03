//Task 2.	A function presenting the operation of a while loop

function christmas_tree(height){
    let y = 1;
    let s = "*"
    while(y < height){
        let z = s
        if (height - y>1){
            var spaces = " ".repeat( height - y);
            s = spaces + s}
        else{
            var spaces = " ".repeat(height-y/4);
            s = "*".repeat(height/2-1)
            s = spaces + s
            console.log(s)

        }

        console.log(s)
        s = z
        s = s + "'*"
        y++;
    }
}

christmas_tree(5)
christmas_tree(12)
christmas_tree(20)
