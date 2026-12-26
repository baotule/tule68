makeLesson("S473", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        7
      ],
      [
        "set",
        "Chặng",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Phút",
        420
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Giờ",
            [
              "+",
              7,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Giờ"
                  ],
                  6
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Phút",
            [
              "×",
              60,
              [
                "var",
                "Giờ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Bận",
        1
      ],
      [
        "set",
        "Chặng",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "wait",
            0.5
          ],
          [
            "add",
            "Chặng",
            1
          ],
          [
            "add",
            "Phút",
            [
              "item",
              [
                "var",
                "Chặng"
              ],
              "Thời"
            ]
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "dir",
            [
              "×",
              0.5,
              [
                "var",
                "Phút"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Phút",
    "Chặng",
    "Bận"
  ],
  "lists": {
    "Thời": [
      35,
      5,
      35
    ]
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        2,
        4,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Phút",
        35
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 7,
    "Phút": 495,
    "Chặng": 3,
    "thirdX": 155,
    "fourthDir": -112.5
  },
  "hint": "Tiết khác:Thay thời lượng trong danh sách.",
  "positions": [
    [
      -135,
      -100
    ],
    [
      145,
      -100
    ],
    [
      155,
      110
    ],
    [
      0,
      35
    ],
    [
      0,
      35
    ]
  ],
  "upright": false,
  "sizes": [
    32,
    32,
    54,
    100,
    100
  ],
  "layers": [
    3,
    3,
    3,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ nhỏ chọn 7, 8 hoặc 9 giờ. Bấm Bạn nhỏ bắt đầu, hai tiết 35 phút và nghỉ 5 phút. Kim trên mặt số tiến lần lượt sau từng chặng (mỗi chặng mất nửa giây mô phỏng), đồng hồ phút giữ tổng phút từ 0 giờ. Kim dừng khi tan tiết thứ hai.",
    "call": "Kim giờ dừng khi tan tiết thứ hai",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Giờ": 7,
          "Phút": 495,
          "Chặng": 3,
          "thirdX": 155,
          "fourthDir": -112.5
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Giờ": 8,
          "Phút": 555,
          "Chặng": 3,
          "fourthDir": -82.5
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Giờ": 9,
          "Phút": 615,
          "Chặng": 3,
          "fourthDir": -52.5
        }
      }
    ]
  }
});
