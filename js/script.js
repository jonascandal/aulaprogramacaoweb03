// Conteúdos
const pages = {
    galeria: `
    <section class="galeria">
        <h2>Galeria de Fotos</h2>
            <div class="galeria-container">
                <img src="assets/galeria-cachorrinhos/fotos(1).JPEG" alt="Cachorrinho 01">
                <img src="assets/galeria-cachorrinhos/fotos(1).jpg" alt="Cachorrinho 02">
                <img src="assets/galeria-cachorrinhos/fotos(2).jpg" alt="Cachorrinho 03">
                <img src="assets/galeria-cachorrinhos/fotos(3).JPG" alt="Cachorrinho 04">
                <img src="assets/galeria-cachorrinhos/fotos(4).JPG" alt="Cachorrinho 05">
                <img src="assets/galeria-cachorrinhos/fotos(5).JPG" alt="Cachorrinho 06">
                <img src="assets/galeria-cachorrinhos/fotos(6).JPG" alt="Cachorrinho 07">
                <img src="assets/galeria-cachorrinhos/fotos(7).jpg" alt="Cachorrinho 08">
                <img src="assets/galeria-cachorrinhos/fotos(8).jpg" alt="Cachorrinho 09">
                <img src="assets/galeria-cachorrinhos/fotos(9).jpg" alt="Cachorrinho 10">
                <img src="assets/galeria-cachorrinhos/fotos(10).jpg" alt="Cachorrinho 11">
                <img src="assets/galeria-cachorrinhos/fotos(11).JPG" alt="Cachorrinho 12">
                <img src="assets/galeria-cachorrinhos/fotos(12).jpg" alt="Cachorrinho 13">
                <img src="assets/galeria-cachorrinhos/fotos(13).JPG" alt="Cachorrinho 14">
                <img src="assets/galeria-cachorrinhos/fotos(14).jpg" alt="Cachorrinho 15">
                <img src="assets/galeria-cachorrinhos/fotos(15).jpg" alt="Cachorrinho 15">
                <img src="assets/galeria-cachorrinhos/fotos(16).jpg" alt="Cachorrinho 17">
                <img src="assets/galeria-cachorrinhos/fotos(17).jpg" alt="Cachorrinho 18">
                <img src="assets/galeria-cachorrinhos/fotos(18).JPG" alt="Cachorrinho 19">
                <img src="assets/galeria-cachorrinhos/fotos(19).JPG" alt="Cachorrinho 20">
                <img src="assets/galeria-cachorrinhos/fotos(20).JPG" alt="Cachorrinho 21">
                <img src="assets/galeria-cachorrinhos/fotos(21).JPG" alt="Cachorrinho 22">
                <img src="assets/galeria-cachorrinhos/fotos(22).JPG" alt="Cachorrinho 23">
                <img src="assets/galeria-cachorrinhos/fotos(23).JPG" alt="Cachorrinho 24">
            </div>
    </section>
    `,
    home:`
    <main>
        <section>
            <h2>Bem-vindo ao Snow & Friends!</h2>
            <p>Organização <em>sem fins lucrativos</em> dedicada ao resgate e cuidados aos animais.</p>
            <img src="assets/cachorro-caramelo-feliz.jpg" alt="Cachorro caramelo sorrindo" width="400" height="200">
        </section>
        <section>
            <h2>Objetivo do nosso projeto!</h2>
            <p>Promover <em>dignidade</em> e oportunidade de acolhimento a todos os animais</p>
            <h3>Contato:</h3>
            <address>
                <p>Endereço: Rua Saturno, 16 - Osasco, SP</p>
                <p>Email: contato@snowandfriends.org</p>
                <p>Telefone: (11) 91234-5678</p>
                <p>Instagram: @snowandfriends</p>
            </address>
        </section>
        <section>
            <h4>Obrigado por fazer parte dessa causa!</h4>
        </section>
    </main>
    `,
    volunteer: `
    <main>
        <section>
        <img src="assets/cachorro-caramelo-resgatado.jpg" alt="Cachorro resgatado" width="300" height="200">
        <p>Preencha os dados abaixo para se tornar um voluntário da Snow & Friends.</p>
            <label for="nome">Nome completo:</label><br>
                <input type="text" id="nome" name="nome" required><br>
            <label for="email">E-mail:</label><br>
                <input type="email" id="email" name="email" required><br>
            <label for="cpf">CPF:</label><br>
                <input type="text" id="cpf" name="cpf" required 
                    pattern="\d{3}\.\d{3}\.\d{3}-\d{2}" 
                     placeholder="000.000.000-00"
                    title="Formato: 000.000.000-00"><br>
            <label for="telefone">Telefone:</label><br>
                <input type="tel" id="telefone" name="telefone" required 
                     pattern="\(\d{2}\) \d{4,5}-\d{4}" 
                    placeholder="(00) 0000-0000"
                    title="Formato: (00) 0000-0000 ou (00) 00000-0000"><br> 
            <button type="submit">Enviar</button>
        </section>
        <section>
            <h4>Obrigado por fazer parte dessa causa!</h4>
        </section>
    </main>
    `,
    donate: `
<main>    
    <section>
        <p>Somos uma ONG dedicada ao resgate, cuidado e reabilitação de animais de rua. Nosso trabalho é movido por amor, compaixão e o apoio de voluntários e doadores como você.</p>
        <img src="assets/cachorro-caramelo-fundo-rosa.jpg" alt="Cachorro caramelo fundo rosa" width="300" height="200">
    </section>
    <section>
        <h2>Como você pode ajudar</h2>
        <ul>
            <li><strong>Seja voluntário:</strong> Ajude nos cuidados com os animais, transporte, eventos e muito mais.</li>
            <li><strong>Doe:</strong> Sua contribuição financeira nos ajuda a comprar ração, medicamentos, pagar tratamentos veterinários e manter nossos abrigos.</li>
            <li><strong>Adote:</strong> Dê um lar cheio de amor para um animal resgatado.</li>
        </ul>
    </section>
    <section>
        <h2>Formas de Doação</h2>
        <p>Você pode doar de várias formas:</p>
        <ul>
            <li>Pix: CNPJ 12.345.678/0001-99</li>
            <li>Transferência bancária: Banco do Amor Animal - Agência 1234 - Conta 56789-0</li>
            <li>Doe presencialmente em nossos eventos ou sede</li>
        </ul>
    </section>
    <section>
        <h2>Entre em contato</h2>
        <p>Quer saber mais ou se voluntariar? Fale conosco:</p>
        <ul>
            <li>Email: contato@snowandfriends.org</li>
            <li>Telefone: (11) 91234-5678</li>
            <li>Instagram: @snowandfriends</li>
    </section>
    <section>
        <h3>Obrigado por fazer parte dessa causa!</h3>
    </section>
</main>
    `
};
//função para carregar pagina
function loadPage(page) {
    const content = document.getElementById('content');
    content.innerHTML = pages[page] || '<h2>Página não encontrada</h2>';
}

// eventos aos links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        loadPage(page);
    });
});

//pagina home como pagina inicial
loadPage('home');