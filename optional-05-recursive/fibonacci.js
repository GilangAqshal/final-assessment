function fibonacci(n) {
    if(n === 0){
        return[0];
    }else if (n === 1) {
        return [0, 1];
    }

    const ambilDeret = fibonacci(n - 1);
    ambilDeret.push(ambilDeret[ambilDeret.length - 1] + ambilDeret[ambilDeret.length - 2]);

    return ambilDeret;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
