<?php
include("conexao.php");
$nome = $_POST['nome'];
$email = $_POST['email'];
$assunto = $_POST['assunto'];
$mensagem = $_POST['mensagem'];
$sql = "INSERT INTO contato (nome, email, assunto, mensagem)
VALUES ('$nome', '$email', '$assunto', '$mensagem')";
if (mysqli_query($conexao, $sql)) {
    echo "Mensagem enviada com sucesso!, vamos voltar para o ";

    echo '<a href="index.html" class="btn-outline">menu</a>';
} else {  
    echo "Erro ao enviar: " . mysqli_error($conexao);
}
mysqli_close($conexao);
?>