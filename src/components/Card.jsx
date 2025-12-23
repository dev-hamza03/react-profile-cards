const Card = ({ user }) => {
  return (
    <div className="p-5 flex gap-8 flex-wrap">
      <div className="w-[280px] rounded-2xl p-2.5 relative bg-white">
        
        <div className="bg-[#C5D3DF] h-[200px] rounded-3xl p-5 w-full">
          <h1 className="text-xl text-right">
            <span className="px-5 py-2 bg-[#EFEFF2] rounded-full">
              Follow <i className="ri-add-line"></i>
            </span>
          </h1>
        </div>

        <div className="p-2 bg-white overflow-hidden w-[108px] h-[108px] rounded-full absolute top-[30%] left-[7%] z-20">
          <div
            className="w-full h-full rounded-full bg-cover bg-center"
            style={{ backgroundImage: `url(${user.image})` }}
          ></div>
        </div>

        <div className="pt-[60px] flex flex-col gap-1 pl-2">
          <h1 className="text-3xl font-semibold">{user.name}</h1>
          <p>{user.bio}</p>
        </div>

        <div className="flex justify-between pt-7 px-2 pb-5">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-semibold">{user.likes}</h1>
            <h3>Likes</h3>
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-semibold">{user.posts}</h1>
            <h3>Posts</h3>
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-semibold">{user.views}</h1>
            <h3>Views</h3>
          </div>
        </div>

      </div>
    </div>
  );
};
