export const Blogs= async (req,res)=>{
    res.json({blogs:[
       {
        Titre: "Maitriser le Backend avec node js",
        Desc : " Je dois faire tout ce qui est a mon pouvoir pour maitriser Node js surtout le Stack MERN"
       },
       {
        Titre: "Maitriser Merise, UML ",
        Desc : " Je dois bien comprendre les modele conceptuel de donnee pour bien realiser le backend"
       }
       ,  {
        Titre: "Realisation des project Educatifs ",
        Desc : " Dans le but de mettre des cours Science Physique a la porter de tous les etudiants "
       }
    ]})
}