import { posts } from "../data/ricettePosts.js";
import { idCheck } from "../functions/function.js";


function paramsRouter(request, response, next){
    const id = Number(request.params.id.trim());
    if (!idCheck(id)) {
        response
            .status(400)
            .json({
                error: "l'ID passato non é valido, Deve essere un numero intero maggiore di zero.",
                result: null
            });
        return
    }; 


    // const slug = request.params.slug.trim();    
    // const post = posts.find(post => post.slug === slug);
    // if (post === undefined) {
    //     response
    //         .status(404)
    //         .json({
    //             error: "Il post non esiste",
    //             result: null
    //         });
    //     return
    // }
    // const postindex = posts.findIndex(post => post.slug === slug);
    request.validatedId = id;
    //request.postindex = postindex;
    next();


}

export default paramsRouter