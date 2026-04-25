import postService from "../services/postService.js";
import userRepository from "../repositories/UserRepository.js";

class PostController {
    // 1. Mostrar todos los posts
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts", { posts }); 
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // 2. Mostrar el formulario para CREAR un post
    async renderNewForm(req, res) {
        try {
            const users = await userRepository.findAll(); // Necesitamos los usuarios para el <select>
            res.render("post-form", { users, post: null });
        } catch (error) {
            res.status(500).send("Error cargando el formulario");
        }
    }

    // 3. Procesar el formulario de CREACIÓN
    async createFromWeb(req, res) {
        try {
            const { title, content, imageUrl, hashtags, user } = req.body;
            // Convertir el string de hashtags ("#hola, #mundo") a un arreglo de strings limpios
            const hashtagsArray = hashtags ? hashtags.split(',').map(h => h.replace('#', '').trim()) : [];
            
            await postService.createPost(user, { title, content, imageUrl, hashtags: hashtagsArray });
            res.redirect("/posts"); // Volver a la lista
        } catch (error) {
            res.status(400).send("Error al crear (Revisa las reglas de longitud): " + error.message);
        }
    }

    // 4. Mostrar el formulario para EDITAR un post
    async renderEditForm(req, res) {
        try {
            const post = await postService.getPostById(req.params.id);
            const users = await userRepository.findAll();
            res.render("post-form", { users, post });
        } catch (error) {
            res.status(500).send("Error cargando el formulario de edición");
        }
    }

    // 5. Procesar el formulario de EDICIÓN
    async updateFromWeb(req, res) {
        try {
            const { title, content, imageUrl, hashtags, user } = req.body;
            const hashtagsArray = hashtags ? hashtags.split(',').map(h => h.replace('#', '').trim()) : [];
            
            await postService.updatePost(req.params.id, { title, content, imageUrl, hashtags: hashtagsArray, user });
            res.redirect("/posts");
        } catch (error) {
            res.status(400).send("Error al actualizar: " + error.message);
        }
    }

    // 6. Procesar ELIMINACIÓN
    async deleteFromWeb(req, res) {
        try {
            await postService.deletePost(req.params.id);
            res.redirect("/posts");
        } catch (error) {
            res.status(500).send("Error al eliminar");
        }
    }
}

export default new PostController();