

const parties = [{
    id: 91,
    name: "Partido dos esportes",
    acronym: "PESp",


},
{
    id: 92,
    name: "Partido dos ritmos músicais",
    acronym: "PMus"

},
{
    id: 93,
    name: "Partido das profissões",
    acronym: "PESp"

}, {
    id: 94,
    name: "Partido das festas populares",
    acronym: "PFest"

},
{
    id: 95,
    name: "Partido do folclore",
    acronym: "PFest"

}




]
const candidates = {

    federal_deputy: [
        {
            id: 9101,
            name: "Atletismo",
            party: 91,
            img: "images/9101_atletismo.jpg"
        },
        {
            id: 9102,
            name: "Ginástica Artistica",
            party: 91,
            img: "images/9102_ginastica.jpg"
        },
        {
            id: 9103,
            name: "Boxe",
            party: 91,
            img: "images/9103_boxe.jpg"
        },
        {
            id: 9104,
            name: "Halterofilismo",
            party: 91,
            img: "images/9104_halterofilismo.jpg"
        },
        {
            id: 9201,
            name: "Sertanejo",
            party: 92,
            img: "images/9201_sertanejo.jpg",
        },
        {
            id: 9202,
            name: "Reggae",
            party: 92,
            img: "images/9202_reggae.jpg",
        },

        {
            id: 9203,
            name: "Música Classica",
            party: 92,
            img: "images/9203_musica_classica.jpg",
        },
        {
            id: 9204,
            name: "Opera",
            party: 92,
            img: "images/9204_opera.jpg",
        },
        {
            id: 9301,
            name: "Artista",
            party: 93,
            img: "images/9301_artista.jpg",
        },
        {
            id: 9301,
            name: "Operário",
            party: 93,
            img: "images/9302_operario.jpg",
        },
        {
            id: 9302,
            name: "Astronauta",
            party: 93,
            img: "images/9303_astronauta.jpg",
        },
        {
            id: 9302,
            name: "Cozinheira",
            party: 93,
            img: "images/9304_cozinheira.jpg",
        },
        {
            id: 9401,
            name: "Boi Bumbá",
            party: 94,
            img: "images/9401_boi_bumba.jpg",
        },
        {
            id: 9402,
            name: "Peão de Boiadeiro",
            party: 94,
            img: "images/9402_peao_de_boiadeiro.jpg",
        },
        {
            id: 9403,
            name: "Oktoberfest",
            party: 94,
            img: "images/9403_oktoberfest.jpg",
        },
        {
            id: 9404,
            name: "Semana Farroupilha",
            party: 94,
            img: "images/9404_semana_farroupilha.jpg",
        },
        {
            id: 9501,
            name: "Lobisomem",
            party: 95,
            img: "images/9501_lobisomem.jpg",
        },
        {
            id: 9502,
            name: "Cuca",
            party: 95,
            img: "images/9502_cura.jpg",
        },
        {
            id: 9503,
            name: "Negrinho do pastoreio",
            party: 95,
            img: "images/9503_negrinho_do_pastoreio.jpg",
        },
        {
            id: 9504,
            name: "Mapinguari",
            party: 95,
            img: "images/9504_mapinguari.jpg",
        }

    ],

    state_deputy: [
        {
            id: 91001,
            name: "Basquete",
            party: 91,
            img: "images/91001_basquete.jpg"
        },
        {
            id: 91002,
            name: "Hipismo",
            party: 91,
            img: "images/91002_hipismo.jpg"
        },
        {
            id: 91003,
            name: "Patinação",
            party: 91,
            img: "images/91003_patinação.jpg"
        },
        {
            id: 92001,
            name: "Frevo",
            party: 92,
            img: "images/92001_frevo.jpg"
        },
        {
            id: 92001,
            name: "Jazz",
            party: 92,
            img: "images/92002_jazz.jpg"
        },
        {
            id: 92003,
            name: "Música Eletrônica",
            party: 92,
            img: "images/92003_musica_eletronica.jpg"
        },
        {
            id: 93001,
            name: "Garçom",
            party: 93,
            img: "images/93001_garcom.jpg"
        },
        {
            id: 93002,
            name: "Motorista",
            party: 93,
            img: "images/93001_motorista.jpg"
        },
        {
            id: 93003,
            name: "Bombeiro",
            party: 93,
            img: "images/93001_bombeiro.jpg"
        },
        {
            id: 94001,
            name: "Páscoa",
            party: 94,
            img: "images/94001_pascoa.jpg"
        },
        {
            id: 94002,
            name: "Réveillon",
            party: 94,
            img: "images/94002_reveillon.jpg"
        },
        {
            id: 94003,
            name: "Festa da Uva",
            party: 94,
            img: "images/94003_festa_da_uva.jpg"
        },
        {
            id: 95001,
            name: "Iara",
            party: 95,
            img: "images/95001_iara.jpg"
        },
        {
            id: 95002,
            name: "Barba-Ruiva",
            party: 95,
            img: "images/95002_barba_ruiva.jpg"
        },
        {
            id: 95003,
            name: "Bicho Papão",
            party: 95,
            img: "images/95003_festa_da_uva.jpg"
        },


    ],
    senator: [
        {
            id: 911,
            name: "Natação",
            party: 91,
            img: "images/911_natacao.jpg",
            substitutes: [
                {
                    name: "Esgrima",
                    img: "images/911_esgrima.jpg",
                    role: "1º Suplente",
                },
                {
                    name: "Rúgbi",
                    img: "images/911_rugbi.jpg",
                    role: "2º Suplente",
                },
            ],
        },
        {
            id: 921,
            name: "Samba",
            party: 92,
            img: "images/921_samba.jpg",
            substitutes: [
                {
                    name: "Tango",
                    img: "images/921_tango.jpg",
                    role: "1º Suplente",
                },
                {
                    name: "Música Disco",
                    img: "images/921_musica_disco.jpg",
                    role: "2º Suplente",
                },
            ],
        },
        {
            id: 931,
            name: "Enfermeira",
            party: 93,
            img: "images/931_enfermeira.jpg",
            substitutes: [
                {
                    name: "Aeromoça",
                    img: "images/931_aeromoca.jpg",
                    role: "1º Suplente",
                },
                {
                    name: "Detetive",
                    img: "images/931_detetive.jpg",
                    role: "2º Suplente",
                },
            ],
        },
        {
            id: 941,
            name: "Festa Junina",
            party: 94,
            img: "images/941_festa_junina.jpg",
            substitutes: [
                {
                    name: "Lavagem do Bonfim",
                    img: "images/941_lavagem_do_bonfim.jpg",
                    role: "1º Suplente",
                },
                {
                    name: "Dia das bruxas",
                    img: "images/941_dia_das_bruxas.jpg",
                    role: "2º Suplente",
                },
            ],
        },
        {
            id: 951,
            name: "Saci Pererê",
            party: 94,
            img: "images/951_saci.jpg",
            substitutes: [
                {
                    name: "Caipora",
                    img: "images/951_caipora.jpg",
                    role: "1º Suplente",
                },
                {
                    name: "Mãe do Ouro ",
                    img: "images/951_mae_doouro.jpg.jpg",
                    role: "2º Suplente",
                },
            ],
        },
    ],
    governor: [
        {
            id: 91,
            name: "Volei",
            img: "images/91_volei.jpg",
            vice: {
                name: "Tênis",
                img: "images/91_tenis.jpg",
                role: "Vice-Governador",
            },
            party: 91, // Adicionando a propriedade party
        },
        {
            id: 92,
            name: "Forró",
            img: "images/92_forro.jpg",
            vice: {
                name: "Pagóde",
                img: "images/92_pagode.jpg",
                role: "Vice-Governador",
            },
            party: 92, // Adicionando a propriedade party
        },
        {
            id: 93,
            name: "Médica",
            img: "images/93_medica.jpg",
            vice: {
                name: "Bibliotecária",
                img: "images/93_bibliotecaria.jpg",
                role: "Vice-Governador",
            },
            party: 93, // Adicionando a propriedade party
        },
        {
            id: 94,
            name: "Independência do Brasil",
            img: "images/94_independencia_do_brasil.jpg",
            vice: {
                name: "Natal",
                img: "images/94_natal.jpg",
                role: "Vice-Governador",
            },
            party: 94, // Adicionando a propriedade party
        },
        {
            id: 95,
            name: "Boto",
            img: "images/95_boto.jpg",
            vice: {
                name: "Boitata",
                img: "images/95_boitata.jpg",
                role: "Vice-Governador",
            },
            party: 95, // Adicionando a propriedade party
        },
    ],
    president: [
        {
            id: 91,
            name: "Futebol",
            party: 91,
            img: "images/91_futebol.jpg",
            vice: {
                name: "Judô",
                img: "images/91_judo.jpg",
                role: "Vice-Presidente",
            }
        },

        {
            id: 92,
            name: "Rock",
            party: 92,
            img: "images/92_rock.jpg",
            vice: {
                name: "Música popular Brasileira",
                img: "images/92_musica_popular_brasileira.jpg",
                role: "Vice-Presidente",
            },
        },
        {
            id: 93,
            name: "Professora",
            party: 93,
            img: "images/93_professora.jpg",
            vice: {
                name: "Mágico",
                img: "images/93_magico.jpg",
                role: "Vice-Presidente",
            },
        },
        {
            id: 94,
            name: "Copa do Mundo",
            party: 94,
            img: "images/94_copa_do_mundo.jpg",
            vice: {
                name: "Carnaval",
                img: "images/94_carnaval.jpg",
                role: "Vice-Presidente",
            },
        },
        {
            id: 95,
            name: "Vitória Regia",
            party: 95,
            img: "images/95_vitoria_regia.jpg",
            vice: {
                name: "Curipira",
                img: "images/95_curupira.jpg",
                role: "Vice-Presidente",
            },
        },
    ]

}