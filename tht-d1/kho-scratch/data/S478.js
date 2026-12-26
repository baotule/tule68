makeLesson("S478", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cặp",
        0
      ],
      [
        "set",
        "Thắng",
        "Chưa"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Cặp"
          ],
          2
        ],
        [
          [
            "add",
            "Cặp",
            1
          ],
          [
            "set",
            "A",
            [
              "+",
              1,
              [
                "×",
                3,
                [
                  "var",
                  "Cặp"
                ]
              ]
            ]
          ],
          [
            "set",
            "B",
            [
              "-",
              7,
              [
                "var",
                "Cặp"
              ]
            ]
          ],
          [
            "either",
            [
              "<",
              [
                "var",
                "A"
              ],
              [
                "var",
                "B"
              ]
            ],
            [
              [
                "set",
                "Thắng",
                "Thỏ"
              ],
              [
                "send",
                "Thỏ"
              ]
            ],
            [
              [
                "set",
                "Thắng",
                "Rùa"
              ],
              [
                "send",
                "Rùa"
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Thắng"
            ],
            "Dãy"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Thỏ"
      ],
      [
        "go",
        150,
        -35
      ]
    ],
    [
      1,
      [
        "receive",
        "Rùa"
      ],
      [
        "go",
        150,
        -90
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -130,
        -35
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -130,
        -90
      ]
    ]
  ],
  "vars": [
    "Cặp",
    "A",
    "B",
    "Thắng"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "A"
        ],
        [
          "var",
          "B"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cặp": 2,
    "Thắng": "Rùa",
    "list": "Thỏ,Rùa",
    "x": 150,
    "other": 150
  },
  "hint": "Cặp mới:Thêm một cặp với thời gian khác.",
  "positions": [
    [
      -130,
      -35
    ],
    [
      -130,
      -90
    ],
    [
      150,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    50
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Hai cặp đua theo thời gian: cặp 1 Thỏ 4, Rùa 6; cặp 2 Thỏ 7, Rùa 5. Bấm vạch đích thực hiện từng cặp và lưu bạn nhanh hơn. Người về đích trước tiến tới vạch; cặp thứ ba không được tính. Cờ xanh xóa bảng.",
    "call": "Sơ đồ nối người thắng với vòng kế",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cặp": 2,
          "Thắng": "Rùa",
          "list": "Thỏ,Rùa",
          "x": 150,
          "other": 150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cặp": 1,
          "A": 4,
          "B": 6,
          "Thắng": "Thỏ",
          "x": 150,
          "other": -130
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cặp": 2,
          "A": 7,
          "B": 5,
          "list": "Thỏ,Rùa"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      10,
      150,
      110
    ]
  }
});
