import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/UserRepository.js";

class PostService {
    async createPost(userId, postData) {
        const user = await userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");
        return await postRepository.create({ ...postData, user: user._id });
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    // Nuevo método
    async getPostById(postId) {
        return await postRepository.findById(postId);
    }

    // Modificado para incluir el updatedAt automático
    async updatePost(postId, postData) {
        const updatedData = { ...postData, updatedAt: Date.now() };
        return await postRepository.update(postId, updatedData);
    }

    async deletePost(postId) {
        return await postRepository.delete(postId);
    }
}

export default new PostService();