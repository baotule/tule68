makeLesson("S273", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cao",
        80
      ],
      [
        "set",
        "Nảy",
        0
      ],
      [
        "set",
        "Cuối",
        0
      ],
      [
        "go",
        0,
        -20
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Cao",
        [
          "-",
          200,
          [
            "var",
            "Cao"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "go",
        0,
        [
          "+",
          -100,
          [
            "var",
            "Cao"
          ]
        ]
      ],
      [
        "set",
        "Nảy",
        0
      ],
      [
        "set",
        "Cuối",
        0
      ],
      [
        "set",
        "H",
        [
          "/",
          [
            "var",
            "Cao"
          ],
          2
        ]
      ],
      [
        "glide",
        0.3,
        0,
        -100
      ],
      [
        "until",
        [
          "<",
          [
            "var",
            "H"
          ],
          10
        ],
        [
          [
            "glide",
            0.25,
            0,
            [
              "+",
              -100,
              [
                "var",
                "H"
              ]
            ]
          ],
          [
            "glide",
            0.25,
            0,
            -100
          ],
          [
            "add",
            "Nảy",
            1
          ],
          [
            "set",
            "Cuối",
            [
              "var",
              "H"
            ]
          ],
          [
            "set",
            "H",
            [
              "/",
              [
                "var",
                "H"
              ],
              2
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cao",
    "Nảy",
    "Cuối",
    "H"
  ],
  "lists": {},
  "hiddenVars": [
    "H"
  ],
  "bugs": [
    {
      "path": [
        2,
        7,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "H",
        [
          "/",
          [
            "var",
            "H"
          ],
          3
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cao": 80,
    "Nảy": 3,
    "Cuối": 10,
    "H": 5,
    "thirdY": -100
  },
  "hint": "Ngưỡng khác:Thử ngưỡng nhìn thấy là 15.",
  "positions": [
    [
      -160,
      -100
    ],
    [
      150,
      -100
    ],
    [
      0,
      -20
    ],
    [
      0,
      -118.75
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    75,
    84
  ],
  "layers": [
    3,
    4,
    5,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thỏ chọn độ cao thả 80 hoặc 120 cho lượt kế. Bấm Bóng để đưa lên độ cao đó, rồi thả xuống vạch đất (tâm bóng y=-100), mỗi lần nảy có độ cao bằng nửa lần trước. Bấm lại khởi động lượt mới. Dừng trước lần nảy thấp hơn 10; Nảy đếm lần còn nhìn thấy, Cuối lưu độ cao lần nảy gần nhất.",
    "call": "Đánh dấu lần nảy cuối nhìn thấy",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Cao": 80,
          "Nảy": 3,
          "Cuối": 10,
          "H": 5,
          "thirdY": -100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Cao": 120,
          "Nảy": 3,
          "Cuối": 15,
          "H": 7.5,
          "thirdY": -100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Cao": 120,
          "Nảy": 0,
          "Cuối": 0,
          "thirdY": -20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "Nảy": 1
            }
          }
        ],
        "expect": {
          "Cao": 80,
          "Nảy": 1,
          "Cuối": 40,
          "H": 20
        }
      }
    ]
  },
  "printCompact": true
});
