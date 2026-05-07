import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  fetchMovieTrailers,
  fetchMovieCredits,
  fetchMovieDetails,
  fetchSimilarMovies,
  image500,
} from "../../utils/moviesapi";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import Loading from "../components/Loading";
import Cast from "../components/Cast";
import PopularMovie from "../components/PopularMovie";
import AsyncStorage from "@react-native-async-storage/async-storage";
import YoutubePlayer from "react-native-youtube-iframe";

var { width, height } = Dimensions.get("window");

export default function MovieScreen() {
  const { params: item } = useRoute();
  const navigation = useNavigation();
  const [movie, setMovie] = useState({});
  const [cast, setCast] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFavorite, toggleFavourite] = useState(false);
  const [movieTrailers, setMovieTrailers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getMovieDetails(item.id);
    getMovieCredits(item.id);
    getSimilarMovies(item.id);
    fetchMovieTrailers(item.id)
      .then((trailers) => {
        setMovieTrailers(trailers);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching movie trailers:", error);
        setIsLoading(false);
      });
  }, [item]);

  // Chức năng lấy thông tin chi tiết phim
  const getMovieDetails = async (id) => {
    const data = await fetchMovieDetails(id);
    setLoading(false);
    if (data) {
      setMovie({ ...movie, ...data });
    }
  };

  const getMovieCredits = async (id) => {
    const data = await fetchMovieCredits(id);
    if (data) {
      setCast(data.cast);
    }
  };

  const getSimilarMovies = async (id) => {
    const data = await fetchSimilarMovies(id);
    if (data && data.results) {
      setSimilarMovies(data.results);
    }
  };

  const formatPopularity = (popularity) => {
    const percentage = (popularity / 1000) * 170;
    return `${Math.round(percentage)} %`;
  };

  const formatRuntime = (runtime) => {
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;

    if (hours === 0) {
      return `${minutes}min`;
    } else if (minutes === 0) {
      return `${hours}h`;
    } else {
      return `${hours}h ${minutes}mins`;
    }
  };

  // Chức năng Thêm Phim vào Màn hình Đã lưu
  const toggleFavouriteAndSave = async () => {
    try {
      // Kiểm tra xem Phim đã có trong Bộ nhớ chưa?
      const savedMovies = await AsyncStorage.getItem("savedMovies");
      let savedMoviesArray = savedMovies ? JSON.parse(savedMovies) : [];

      // Kiểm tra xem phim đã có trong danh sách đã lưu chưa
      const isMovieSaved = savedMoviesArray.some(
        (savedMovie) => savedMovie.id === item.id
      );

      if (!isMovieSaved) {
        // Nếu phim không được lưu, hãy thêm phim vào danh sách đã lưu
        savedMoviesArray.push(movie);
        await AsyncStorage.setItem(
          "savedMovies",
          JSON.stringify(savedMoviesArray)
        );
        toggleFavourite(true);
      } else {
        // Nếu phim đã được lưu, hãy xóa phim đó khỏi danh sách
        const updatedSavedMoviesArray = savedMoviesArray.filter(
          (savedMovie) => savedMovie.id !== item.id
        );
        await AsyncStorage.setItem(
          "savedMovies",
          JSON.stringify(updatedSavedMoviesArray)
        );
        toggleFavourite(false);
      }
    } catch (error) {
      console.log("Error Saving Movie", error);
    }
  };

  useEffect(() => {
    // Tải phim đã lưu từ AsyncStorage khi thành phần được gắn kết
    const loadSavedMovies = async () => {
      try {
        const savedMovies = await AsyncStorage.getItem("savedMovies");
        const savedMoviesArray = savedMovies ? JSON.parse(savedMovies) : [];

        // Kiểm tra xem phim đã có trong danh sách đã lưu chưa
        const isMovieSaved = savedMoviesArray.some(
          (savedMovie) => savedMovie.id === item.id
        );

        toggleFavourite(isMovieSaved);
      } catch (error) {
        console.log("Error Loading Saved Movies", error);
      }
    };

    loadSavedMovies();
  }, [item.id]);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 20 }}
      className="flex-1 ng-neutral-900"
    >
      {/* Nút Quay lại và Poster Phim*/}
      <View className="w-full">
        {/* Biểu tượng icon trái tim*/}
        <View className="z-20 w-full flex-row justify-between items-center px-4 mt-12 absolute">
          {/* Nút quay lại*/}
          <View className="bg-[#2496ff] p-2 rounded-full items-center justify-center">
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <ChevronLeftIcon size={30} strokeWidth={2} color="white" />
            </TouchableOpacity>
          </View>

          {/* Nút trái tim */}
          <View className="bg-[#2496ff] p-2 rounded-full items-center justify-center">
            <TouchableOpacity onPress={toggleFavouriteAndSave}>
              <HeartIcon
                size={30}
                strokeWidth={2}
                color={isFavorite ? "red" : "white"}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Trailer Phim */}
        <View>
          {movieTrailers.length > 0 ? (
            <YoutubePlayer
              height={300}
              play={true}
              videoId={movieTrailers[0]} // Hien thi trailer dau tien trong danh sach
            />
          ) : (
            <Text>Không có trailer</Text>
          )}
        </View>

        {/* Thông tin phim */}
        <View
          className="space-y-3 flex-1 bg-white relative py-4 mt-[-98] overflow-hidden"
          style={{ borderTopLeftRadius: 30, borderTopRightRadius: 30 }}
        >
          <Image
            source={require("../../assets/images/homescreen1.png")}
            style={{
              width,
              height,
            }}
            resizeMode="cover"
            className="absolute top-0 left-0"
          />

          {/* Tiêu đề phim */}
          <View className="space-y-3 p-4">
            <Text className="text-white text-left text-2xl font-bold tracking-widest">
              {movie?.title}
            </Text>

            {/* Thể loại */}
            <Text className="flex-row space-x-2">
              {movie?.genres?.map((genre, index) => {
                let showDot = index + 1 !== movie.genres.length;
                return (
                  <Text
                    key={index}
                    className="text-neutral-400 font-semibold text-base text-center"
                  >
                    {genre?.name} {showDot ? "• " : null}
                  </Text>
                );
              })}
            </Text>

            {/* Năm phát hành, Thời gian chiếu */}
            {movie?.id ? (
              <View className=" bg-[#2496ff] p-2 w-3/4 rounded-lg]">
                <Text className="text-white font-semibold text-base text-left">
                  {formatPopularity(movie?.popularity)} {" * "}{" "}
                  {formatRuntime(movie?.runtime)} {}{" "}
                  {movie?.release_date?.split("-")[0] || "N/A"}
                </Text>
              </View>
            ) : null}

            {/* Miêu tả */}
            <Text className="text-neutral-300 text-sm tracking-widest leading-6">
              {movie?.overview}
            </Text>

            {/* Dàn diễn viên */}
            {movie?.id && cast.length > 0 && (
              <Cast navigation={navigation} cast={cast} />
            )}

            {/* Phim tương tự */}
            {movie?.id && similarMovies.length > 0 && (
              <PopularMovie title="Phim tương tự" data={similarMovies} />
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
