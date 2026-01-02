
import React, { useState, useEffect, useRef } from 'react';
import { 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Image as ImageIcon, 
  Newspaper, 
  Save, 
  X,
  LogOut,
  ChevronRight,
  Upload,
  AlertCircle,
  FileImage,
  FileText,
  Download
} from 'lucide-react';
import { INITIAL_NEWS_POSTS, INITIAL_GALLERY_IMAGES } from '../constants';

interface NewsPost {
  id: string;
  title: string;
  date: string;
  loc: string;
  desc: string;
  tag: string;
  images?: string[];
}

interface ResourceFile {
  name: string;
  data: string; // Base64
}

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'news' | 'gallery' | 'resources'>('news');
  const [news, setNews] = useState<NewsPost[]>([]);
  const [gallery, setGallery] = useState<string[]>([]);
  const [investorDeck, setInvestorDeck] = useState<ResourceFile | null>(null);
  
  const [editingPost, setEditingPost] = useState<NewsPost | null>(null);
  const [newPost, setNewPost] = useState<Omit<NewsPost, 'id'>>({ 
    title: '', 
    date: new Date().toISOString().split('T')[0], 
    loc: '', 
    desc: '', 
    tag: 'News',
    images: [] 
  });
  const [newImageUrl, setNewImageUrl] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const deckInputRef = useRef<HTMLInputElement>(null);

  // Load state from localStorage
  useEffect(() => {
    const savedNews = localStorage.getItem('ds_news');
    const savedGallery = localStorage.getItem('ds_gallery');
    const savedDeck = localStorage.getItem('ds_investor_deck');
    
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    } else {
      setNews(INITIAL_NEWS_POSTS);
      localStorage.setItem('ds_news', JSON.stringify(INITIAL_NEWS_POSTS));
    }

    if (savedGallery) {
      setGallery(JSON.parse(savedGallery));
    } else {
      setGallery(INITIAL_GALLERY_IMAGES);
      localStorage.setItem('ds_gallery', JSON.stringify(INITIAL_GALLERY_IMAGES));
    }

    if (savedDeck) {
      setInvestorDeck(JSON.parse(savedDeck));
    }
  }, []);

  // Save state helpers
  const saveNews = (updatedNews: NewsPost[]) => {
    setNews(updatedNews);
    try {
      localStorage.setItem('ds_news', JSON.stringify(updatedNews));
    } catch (e) {
      alert("Storage limit reached. Try using fewer or smaller images.");
    }
  };

  const saveGallery = (updatedGallery: string[]) => {
    setGallery(updatedGallery);
    localStorage.setItem('ds_gallery', JSON.stringify(updatedGallery));
  };

  // PDF Handlers
  const handleDeckUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert("Please upload a PDF file.");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      alert("File is too large. LocalStorage limit is ~5MB total. Please use a PDF under 2MB for this prototype.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const resource = { name: file.name, data: reader.result as string };
      setInvestorDeck(resource);
      localStorage.setItem('ds_investor_deck', JSON.stringify(resource));
    };
    reader.readAsDataURL(file);
  };

  const removeDeck = () => {
    if (window.confirm("Remove investor deck?")) {
      setInvestorDeck(null);
      localStorage.removeItem('ds_investor_deck');
    }
  };

  // File Handlers for News Post Images
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    setFileError(null);

    const currentImages = editingPost ? (editingPost.images || []) : (newPost.images || []);
    
    if (currentImages.length + files.length > 5) {
      setFileError("Maximum 5 images allowed per post.");
      return;
    }

    const newImageStrings: string[] = [];

    for (const file of files) {
      if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        setFileError(`File ${file.name} is not a valid JPG or PNG.`);
        continue;
      }
      if (file.size > 2 * 1024 * 1024) {
        setFileError(`File ${file.name} exceeds 2MB limit.`);
        continue;
      }

      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve) => {
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      newImageStrings.push(base64);
    }

    if (editingPost) {
      setEditingPost({ ...editingPost, images: [...(editingPost.images || []), ...newImageStrings] });
    } else {
      setNewPost({ ...newPost, images: [...(newPost.images || []), ...newImageStrings] });
    }
    
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImageFromPost = (index: number) => {
    if (editingPost) {
      const updatedImages = [...(editingPost.images || [])];
      updatedImages.splice(index, 1);
      setEditingPost({ ...editingPost, images: updatedImages });
    } else {
      const updatedImages = [...(newPost.images || [])];
      updatedImages.splice(index, 1);
      setNewPost({ ...newPost, images: updatedImages });
    }
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [{ ...newPost, id: Date.now().toString() }, ...news];
    saveNews(updated);
    setNewPost({ 
      title: '', 
      date: new Date().toISOString().split('T')[0], 
      loc: '', 
      desc: '', 
      tag: 'News',
      images: [] 
    });
  };

  const handleDeleteNews = (id: string) => {
    if (window.confirm('Delete this post?')) {
      const updated = news.filter(p => p.id !== id);
      saveNews(updated);
    }
  };

  const handleEditNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    const updated = news.map(p => p.id === editingPost.id ? editingPost : p);
    saveNews(updated);
    setEditingPost(null);
  };

  const handleAddImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl.trim()) return;
    const updated = [newImageUrl, ...gallery];
    saveGallery(updated);
    setNewImageUrl('');
  };

  const handleDeleteImage = (index: number) => {
    if (window.confirm('Remove this image from gallery?')) {
      const updated = [...gallery];
      updated.splice(index, 1);
      saveGallery(updated);
    }
  };

  const postImages = editingPost ? (editingPost.images || []) : (newPost.images || []);

  return (
    <div className="pt-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-poppins font-bold text-navy flex items-center">
              <Settings className="mr-3 text-innovation-orange" /> Admin Control Center
            </h1>
            <p className="text-gray-500 text-sm">Manage dynamic content and resources for the Deep Shift AI website.</p>
          </div>
          <button 
            onClick={() => window.location.hash = '/'}
            className="flex items-center text-sm font-bold text-gray-400 hover:text-navy transition-colors"
          >
            <LogOut size={16} className="mr-2" /> Exit Dashboard
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 bg-gray-200 p-1 rounded-2xl w-fit mb-8">
          <button 
            onClick={() => setActiveTab('news')}
            className={`px-8 py-3 rounded-xl text-sm font-bold flex items-center transition-all ${activeTab === 'news' ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
          >
            <Newspaper size={18} className="mr-2" /> News & Events
          </button>
          <button 
            onClick={() => setActiveTab('gallery')}
            className={`px-8 py-3 rounded-xl text-sm font-bold flex items-center transition-all ${activeTab === 'gallery' ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
          >
            <ImageIcon size={18} className="mr-2" /> Gallery Manager
          </button>
          <button 
            onClick={() => setActiveTab('resources')}
            className={`px-8 py-3 rounded-xl text-sm font-bold flex items-center transition-all ${activeTab === 'resources' ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
          >
            <FileText size={18} className="mr-2" /> Resources
          </button>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form Side */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 sticky top-28 max-h-[80vh] overflow-y-auto custom-scrollbar">
              {activeTab === 'news' && (
                <>
                  <h3 className="text-xl font-poppins font-bold text-navy mb-6 flex items-center">
                    {editingPost ? <Edit3 className="mr-2 text-innovation-orange" /> : <Plus className="mr-2 text-innovation-orange" />}
                    {editingPost ? 'Edit Post' : 'Create New Post'}
                  </h3>
                  <form onSubmit={editingPost ? handleEditNews : handleAddNews} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Post Title</label>
                      <input 
                        required
                        placeholder="e.g. AI Summit 2025" 
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-innovation-orange"
                        value={editingPost ? editingPost.title : newPost.title}
                        onChange={e => editingPost ? setEditingPost({...editingPost, title: e.target.value}) : setNewPost({...newPost, title: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Date</label>
                        <input 
                          required
                          type="date"
                          className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-innovation-orange"
                          value={editingPost ? editingPost.date : newPost.date}
                          onChange={e => editingPost ? setEditingPost({...editingPost, date: e.target.value}) : setNewPost({...newPost, date: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Tag</label>
                        <select 
                          className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-innovation-orange"
                          value={editingPost ? editingPost.tag : newPost.tag}
                          onChange={e => editingPost ? setEditingPost({...editingPost, tag: e.target.value}) : setNewPost({...newPost, tag: e.target.value})}
                        >
                          <option>News</option>
                          <option>Event</option>
                          <option>Corporate</option>
                          <option>Innovation</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Location</label>
                      <input 
                        required
                        placeholder="e.g. Kampala, Uganda" 
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-innovation-orange"
                        value={editingPost ? editingPost.loc : newPost.loc}
                        onChange={e => editingPost ? setEditingPost({...editingPost, loc: e.target.value}) : setNewPost({...newPost, loc: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Description</label>
                      <textarea 
                        required
                        placeholder="Describe the highlight..." 
                        rows={4}
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-innovation-orange"
                        value={editingPost ? editingPost.desc : newPost.desc}
                        onChange={e => editingPost ? setEditingPost({...editingPost, desc: e.target.value}) : setNewPost({...newPost, desc: e.target.value})}
                      />
                    </div>

                    <div className="space-y-3 pt-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 block">Post Images ({postImages.length}/5)</label>
                      <div className="grid grid-cols-3 gap-2">
                        {postImages.map((img, idx) => (
                          <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-100 group">
                            <img src={img} alt="preview" className="w-full h-full object-cover" />
                            <button type="button" onClick={() => removeImageFromPost(idx)} className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                        {postImages.length < 5 && (
                          <button type="button" onClick={() => fileInputRef.current?.click()} className="aspect-square rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-innovation-orange transition-all">
                            <Upload size={16} className="mb-1" />
                            <span className="text-[8px] font-bold uppercase">Add</span>
                          </button>
                        )}
                      </div>
                      <input type="file" ref={fileInputRef} className="hidden" accept="image/jpeg,image/png,image/jpg" multiple onChange={handleFileChange} />
                      {fileError && <div className="flex items-center text-red-500 text-[10px] font-bold bg-red-50 p-2 rounded-lg"><AlertCircle size={12} className="mr-1 shrink-0" /> {fileError}</div>}
                    </div>

                    <div className="flex gap-2 pt-4">
                      <button type="submit" className="flex-1 bg-navy text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-innovation-orange transition-all shadow-lg shadow-navy/10">
                        <Save size={18} className="mr-2" /> {editingPost ? 'Update' : 'Publish'}
                      </button>
                      {editingPost && (
                        <button type="button" onClick={() => setEditingPost(null)} className="p-3 bg-gray-100 rounded-xl text-gray-500 hover:text-navy">
                          <X size={20} />
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}

              {activeTab === 'gallery' && (
                <>
                  <h3 className="text-xl font-poppins font-bold text-navy mb-6 flex items-center">
                    <Plus className="mr-2 text-innovation-blue" /> Add to Gallery
                  </h3>
                  <p className="text-xs text-gray-400 mb-6 leading-relaxed">Gallery images are displayed in the continuous scrolling sections of the News page.</p>
                  <form onSubmit={handleAddImage} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Image URL</label>
                      <input 
                        required
                        placeholder="Direct link to image..." 
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-innovation-blue"
                        value={newImageUrl}
                        onChange={e => setNewImageUrl(e.target.value)}
                      />
                    </div>
                    {newImageUrl && (
                      <div className="aspect-video rounded-2xl overflow-hidden border border-gray-100 mb-4 bg-gray-50">
                        <img src={newImageUrl} className="w-full h-full object-cover" alt="Preview" onError={(e) => (e.currentTarget.style.display='none')} />
                      </div>
                    )}
                    <button type="submit" className="w-full bg-innovation-blue text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-navy transition-all shadow-lg shadow-innovation-blue/20">
                      <Plus size={18} className="mr-2" /> Add Image
                    </button>
                  </form>
                </>
              )}

              {activeTab === 'resources' && (
                <>
                  <h3 className="text-xl font-poppins font-bold text-navy mb-6 flex items-center">
                    <FileText className="mr-2 text-innovation-orange" /> Public Resources
                  </h3>
                  <p className="text-xs text-gray-400 mb-6 leading-relaxed">Upload documents that users can download from the projects and contact pages.</p>
                  
                  <div className="space-y-6">
                    <div className="p-6 rounded-[32px] bg-gray-50 border-2 border-dashed border-gray-200">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 text-innovation-orange">
                          <FileText size={24} />
                        </div>
                        <h4 className="text-sm font-bold text-navy mb-2">Investor Deck (PDF)</h4>
                        {investorDeck ? (
                          <div className="w-full">
                            <p className="text-[10px] text-green-600 font-bold mb-4 truncate px-4">{investorDeck.name}</p>
                            <div className="flex gap-2">
                               <button 
                                onClick={() => deckInputRef.current?.click()}
                                className="flex-1 bg-white border border-gray-200 py-2 rounded-lg text-[10px] font-bold text-navy hover:bg-gray-100"
                              >
                                Replace
                              </button>
                              <button 
                                onClick={removeDeck}
                                className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="text-[10px] text-gray-400 mb-4">Users can download this on the Projects page.</p>
                            <button 
                              onClick={() => deckInputRef.current?.click()}
                              className="bg-navy text-white px-6 py-2 rounded-xl text-xs font-bold hover:bg-innovation-orange transition-colors"
                            >
                              Upload Deck
                            </button>
                          </>
                        )}
                        <input 
                          type="file" 
                          ref={deckInputRef} 
                          className="hidden" 
                          accept="application/pdf" 
                          onChange={handleDeckUpload} 
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* List Side */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 min-h-[600px]">
              {activeTab === 'news' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-poppins font-bold text-navy">Manage Posts ({news.length})</h3>
                  </div>
                  {news.length === 0 && <p className="text-center py-20 text-gray-400 italic">No news posts yet. Create one on the left.</p>}
                  {news.map((post) => (
                    <div key={post.id} className="p-6 rounded-3xl border border-gray-50 bg-gray-50/50 flex flex-col md:flex-row md:items-center justify-between group hover:bg-white hover:shadow-xl transition-all">
                      <div className="flex items-center space-x-4 mb-4 md:mb-0 max-w-md">
                        {post.images && post.images.length > 0 ? (
                          <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                            <img src={post.images[0]} className="w-full h-full object-cover" alt="" />
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-gray-200 flex items-center justify-center shrink-0">
                            <FileImage className="text-gray-400 w-8 h-8" />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center space-x-3 mb-1">
                            <span className="bg-innovation-blue/10 text-innovation-blue text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">{post.tag}</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{post.date}</span>
                          </div>
                          <h4 className="font-poppins font-bold text-navy truncate">{post.title}</h4>
                          <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{post.loc}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setEditingPost(post);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="p-3 bg-white text-gray-400 hover:text-innovation-blue border border-gray-100 rounded-xl transition-all shadow-sm"
                          title="Edit Post"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDeleteNews(post.id)}
                          className="p-3 bg-white text-gray-400 hover:text-red-500 border border-gray-100 rounded-xl transition-all shadow-sm"
                          title="Delete Post"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-poppins font-bold text-navy">Gallery Images ({gallery.length})</h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {gallery.length === 0 && <p className="col-span-full text-center py-20 text-gray-400 italic">Gallery is empty.</p>}
                    {gallery.map((url, idx) => (
                      <div key={idx} className="relative aspect-[16/10] rounded-2xl overflow-hidden group border border-gray-100 bg-gray-50">
                        <img src={url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="" />
                        <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                          <button 
                            onClick={() => handleDeleteImage(idx)}
                            className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'resources' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-poppins font-bold text-navy">Active Resources</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {investorDeck ? (
                      <div className="p-6 rounded-3xl border border-gray-100 bg-gray-50 flex items-center justify-between group">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-innovation-orange/10 text-innovation-orange rounded-xl flex items-center justify-center">
                            <FileText />
                          </div>
                          <div>
                            <h4 className="font-bold text-navy text-sm">Investor Deck</h4>
                            <p className="text-[10px] text-gray-400">PDF Document • Ready for download</p>
                          </div>
                        </div>
                        <a 
                          href={investorDeck.data} 
                          download={investorDeck.name}
                          className="p-3 bg-white text-gray-400 hover:text-innovation-orange rounded-xl shadow-sm"
                        >
                          <Download size={18} />
                        </a>
                      </div>
                    ) : (
                      <p className="col-span-full text-center py-20 text-gray-400 italic">No resources uploaded yet.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
