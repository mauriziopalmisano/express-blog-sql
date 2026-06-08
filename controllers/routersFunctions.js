import { posts } from "../data/ricettePosts.js";
import { idCheck, idGenerator, validator, slugGenerator } from "../functions/function.js";
import { defaultOBJ } from "../data/ricettePosts.js";
import { connection } from "../data/db_connection.js";


/*---------------------------------------------------------------------
INDEX
---------------------------------------------------------------------*/
export async function index(request, response) {

    let queryIndex = `
    select id, title, content, image
    from posts
    `
    const queryParams = [];
    const { tag } = request.query;
    if (tag !== undefined) {
        const searchTag = tag.toLowerCase();
        queryIndex = `
        select  title, content, image
        from posts p
        join post_tag pt
        on pt.post_id = p.id
        join tags t
        on t.id = pt.tag_id
        where t.label = ?;
        `
        queryParams.push(searchTag);
    }

    /* 
    const maxPrepTimeChecked = Number(maxPrepTime.trim());
    let filtredPosts = [...posts];
        filtredPosts = filtredPosts.filter(post => post.tags.map(tag => tag.toLowerCase()).includes(searchTag));
        }
        if (!isNaN(maxPrepTimeChecked)) {
            filtredPosts = filtredPosts.filter(post => post.prep_time <= maxPrepTimeChecked);
            }
            if (!filtredPosts || filtredPosts.length === 0) {
                response
                .status(404)
                .json({
                    error: "nessun post é stato trovato",
                    result: null
                    });
                    return
                    } */
    try {

        const [result] = await connection.execute(queryIndex, queryParams);

        if (result.length === 0) {
            response
                .status(404)
                .json({
                    error: "nessun post é stato trovato",
                    result: null
                });
            return
        }
        response.json({
            error: null,
            result: result
        });

    } catch (error) {
        response
            .status(500)
            .json({
                error: "nope",
                result: null
            });
    }
}



/*---------------------------------------------------------------------
SHOW
---------------------------------------------------------------------*/
export async function show(request, response) {
    /* const id = Number(request.params.id.trim());
    if (!idCheck(id)) {
        response
            .status(400)
            .json({
                error: "l'ID passato non é valido, Deve essere un numero intero maggiore di zero.",
                result: null
            });
        return
    }; */
    try {
        const id = request.validatedId;
        const queryShow = `
            select title, content, image
            from posts p
            where p.id = ?`;

        const [result] = await connection.execute(queryShow, [id]);

        if (result.length === 0) {
            response
                .status(404)
                .json({
                    error: 'il post non esiste',
                    result: null
                });
            return
        }
        const post = result[0];
        response.json({
            error: null,
            result: post
        });
    } catch (error) {
        response
            .status(500)
            .json({
                error: 'errore nella richiesta',
                result: null
            });
    }
}



/*---------------------------------------------------------------------
STORE
---------------------------------------------------------------------*/
export function store(request, response) {

    const newPost = { ...defaultOBJ, ...request.body, id: idGenerator(), slug: slugGenerator(receivedData), created_at: new Date().toISOString() }
    posts.push(newPost);
    response
        .status(201)
        .json({
            message: 'Post aggiunto con successo',
            result: posts
        });
}



/*---------------------------------------------------------------------
UPDATE
---------------------------------------------------------------------*/
export function update(request, response) {
    /*const id = Number(request.params.id);
    if (!idCheck(id)) {
        response
            .status(400)
            .json({
                error: "l'ID passato non é valido, Deve essere un numero intero maggiore di zero.",
                result: null
            });
        return
    }; */

    const updatedPost = { ...request.postfound, ...request.body };
    if (post.title !== updatedPost.title) {
        updatedPost.slug = slugGenerator(updatedPost);
    }
    posts.splice(postIndex, 1, updatedPost);
    response
        .json({
            error: null,
            result: 'il post é stato aggiornato con successo'
        });
}





/*---------------------------------------------------------------------
MODIFY
---------------------------------------------------------------------*/
export function modify(request, response) {
    //const id = Number(request.params.id);
    const slug = request.params.slug.trim();
    response.json(`richiesta di modificare parti del post con lo slug ${slug}`);
}




/*---------------------------------------------------------------------
DESTROY
---------------------------------------------------------------------*/
export async function destroy(request, response) {
    /*     const id = Number(request.params.id);
        if (!idCheck(id)) {
            response
                .status(400)
                .json({
                    error: "l'ID passato non é valido, Deve essere un numero intero maggiore di zero.",
                    result: null
                });
            return
        }; */

    try {
        const id = request.validatedId;
        const queryDestroyTag = `
        delete from post_tag 
        where post_id = ?;`
        const queryDestroyPost = `
        delete from posts 
        where id = ?;`
        await connection.beginTransaction();
        await connection.execute(queryDestroyTag, [id]);
        const [result] = await connection.execute(queryDestroyPost, [id]);
        await connection.commit();
        response
            .json({
                error: null,
                result: 'il post é stato eliminato con successo'
            });
    } catch (error) {
        response
            .status(500)
            .json({
                error: "errore durante l'eliminazione:"+ error,
                result: null
            });
    }

    //posts.splice(request.postIndex, 1);
}