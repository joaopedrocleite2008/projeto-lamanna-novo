class SidebarComponent extends HTMLElement {
    constructor() {
        super();
        this.currentPage = this.getAttribute('page') || '';
    }

    connectedCallback() {
        this.innerHTML = this.createSidebarHTML();
    }

    createSidebarHTML() {
        return `
            <aside class="fixed top-0 left-0 w-64 h-full bg-[#1a1a1a] text-gray-300 flex flex-col p-4 z-20 overflow-y-auto">
                <div class="flex items-center mb-6">
                    <img src="AI.jpg" alt="Logo" class="w-8 h-8 mr-2 rounded">
                    <span class="font-bold text-white text-lg">allinone</span>
                </div>

                <div class="flex items-center justify-between bg-[#2d2d2d] p-3 rounded-lg mb-4">
                    <div class="flex items-center">
                        <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-black mr-3">U</div>
                        <div>
                            <p class="text-sm font-semibold text-white">UXMaestroXR...</p>
                        </div>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                </div>
                
                <div class="flex items-center justify-between text-sm mb-4 bg-[#2d2d2d] p-2 rounded-lg">
                    <div class="flex items-center">
                        <span class="text-yellow-400 mr-2">✦</span>
                        <span class="text-white font-semibold">150</span>
                    </div>
                    <button class="bg-white text-black text-xs px-3 py-1 rounded-md font-semibold hover:bg-gray-200">Atualizar</button>
                </div>

                <nav class="flex-grow">
                    <div class="mb-4">
                        <a href="home.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'home' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                            <svg class="w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5"></path>
                            </svg> 
                            Início
                        </a>
                        <a href="library.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'library' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                            <svg class="w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"></path>
                            </svg> 
                            Biblioteca
                        </a>
                    </div>

                    <h3 class="text-xs text-gray-500 font-semibold uppercase mt-6 mb-2 px-3">Ferramentas IA</h3>
                    <a href="image.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'image' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z"></path>
                        </svg> 
                        Imagem
                    </a>
                    <a href="video.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'video' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0013.5 5.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z"></path>
                        </svg> 
                        Vídeo
                    </a>
                    <a href="flow.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'flow' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.5 4.5l-4 4-4-4"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.5 19.5l-4-4-4 4"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 11.5h15"></path>
                        </svg> 
                        Flow State
                    </a>
                    <a href="realtime.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'realtime' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-2.474-1.928-1.518 2.718-.125L13.684 9.9l1.274 2.517 2.718.125-1.928 1.518.569 2.474-2.51-2.225z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg> 
                        Canvas Tempo Real
                    </a>
                    <a href="realtimegeneration.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'realtimegeneration' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.548L16.5 21.75l-.398-1.202a3.375 3.375 0 00-2.455-2.455L12.75 18l1.202-.398a3.375 3.375 0 002.455-2.455L16.5 14.25l.398 1.202a3.375 3.375 0 002.455 2.455L20.25 18l-1.202.398a3.375 3.375 0 00-2.455 2.455z"></path>
                        </svg> 
                        Geração Tempo Real
                    </a>
                    <a href="canvas.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'canvas' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"></path>
                        </svg> 
                        Editor Canvas
                    </a>
                    <a href="uni.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'uni' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h-4.5m4.5 0L15 9m5.25 11.25v-4.5m0 4.5h-4.5m4.5 0L15 15"></path>
                        </svg> 
                        Upscaler Universal
                    </a>

                    <h3 class="text-xs text-gray-500 font-semibold uppercase mt-6 mb-2 px-3">Avançado</h3>
                    <a href="modelstraining.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'modelstraining' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75"></path>
                        </svg> 
                        Modelos e Treinamento
                    </a>
                    <a href="texturegeneration.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'texturegeneration' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                        <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.548L16.5 21.75l-.398-1.202a3.375 3.375 0 00-2.455-2.455L12.75 18l1.202-.398a3.375 3.375 0 002.455-2.455L16.5 14.25l.398 1.202a3.375 3.375 0 002.455 2.455L20.25 18l-1.202.398a3.375 3.375 0 00-2.455 2.455z"></path>
                        </svg> 
                        Geração de Textura
                        <span class="ml-auto bg-white text-black text-xs px-2 py-0.5 rounded-full">Alpha</span>
                    </a>
                    
                    <div class="mt-4">
                        <a href="what.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'what' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                            <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg> 
                            Novidades
                        </a>
                        <a href="premiunplas.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'premiunplas' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                            <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16v4m-2-2h4m5 11v4m-2-2h4m-5-7l-3 3-3-3m5 5l3 3 3-3"></path>
                            </svg> 
                            Planos Premium
                        </a>
                        <a href="apiacess.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'apiacess' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                            <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                            </svg> 
                            Acesso API
                        </a>
                        <a href="settings.html" class="flex items-center py-2 px-3 text-gray-300 ${this.currentPage === 'settings' ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}">
                            <svg class="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"></path>
                            </svg> 
                            Configurações
                        </a>
                    </div>
                </nav>

                <div class="mt-auto pt-4 border-t border-gray-700">
                    <div class="flex items-center justify-between text-xs text-gray-500 px-3">
                        <div class="flex space-x-2">
                            <a href="terms.html" class="hover:text-white" onclick="window.location.href='terms.html'; return false;">Termos</a>
                            <a href="#" class="hover:text-white">DMCA</a>
                            <a href="#" class="hover:text-white">Afiliados</a>
                        </div>
                    </div>
                </div>
            </aside>
        `;
    }
}

customElements.define('sidebar-component', SidebarComponent);

function initSidebar(currentPage = '') {
    // Compatibilidade
}