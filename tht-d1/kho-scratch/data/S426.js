makeLesson("S426", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Trái",
        0
      ],
      [
        "set",
        "Phải",
        0
      ],
      [
        "set",
        "Đôi",
        0
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ],
      [
        "wipe",
        "Dãy"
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
          "<",
          [
            "+",
            [
              "var",
              "Trái"
            ],
            [
              "var",
              "Phải"
            ]
          ],
          6
        ],
        [
          [
            "add",
            "Trái",
            1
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
        "if",
        [
          "<",
          [
            "+",
            [
              "var",
              "Trái"
            ],
            [
              "var",
              "Phải"
            ]
          ],
          6
        ],
        [
          [
            "add",
            "Phải",
            1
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
        "set",
        "A",
        [
          "var",
          "Trái"
        ]
      ],
      [
        "set",
        "B",
        [
          "var",
          "Phải"
        ]
      ],
      [
        "set",
        "Đôi",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "until",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "A"
            ],
            0
          ],
          [
            "=",
            [
              "var",
              "B"
            ],
            0
          ]
        ],
        [
          [
            "add",
            "A",
            -1
          ],
          [
            "add",
            "B",
            -1
          ],
          [
            "add",
            "Đôi",
            1
          ],
          [
            "push",
            "● — ●",
            "Dãy"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "A"
          ],
          0
        ],
        [
          [
            "say",
            [
              "join",
              "Trái ",
              [
                "var",
                "A"
              ]
            ]
          ]
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "B"
              ],
              0
            ],
            [
              [
                "say",
                [
                  "join",
                  "Phải ",
                  [
                    "var",
                    "B"
                  ]
                ]
              ]
            ],
            [
              [
                "say",
                "Đều"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trái",
    "Phải",
    "Đôi",
    "A",
    "B"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "A",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trái": 3,
    "Phải": 2,
    "A": 1,
    "B": 0,
    "Đôi": 2,
    "list": "● — ●,● — ●",
    "say": "Trái 1"
  },
  "hint": "Quên lấy quả trái:Đổi A trừ 1 thành 0.",
  "positions": [
    [
      -90,
      80
    ],
    [
      60,
      80
    ],
    [
      0,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ để chia một quả sang trái, Bạn đồng hành chia sang phải, tối đa 6 quả. Bấm Quả để ghép từng đôi đối diện, bảng Dãy ghi từng đôi. Phần A/B còn lại chỉ bên nhiều hơn; chia thêm rồi ghép lại được.",
    "call": "Chỉ bên nhiều hơn bằng phần không có đôi",
    "alt": 4,
    "gestures": [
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
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Trái": 3,
          "Phải": 2,
          "A": 1,
          "B": 0,
          "Đôi": 2,
          "list": "● — ●,● — ●",
          "say": "Trái 1"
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
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Trái": 1,
          "Phải": 3,
          "A": 0,
          "B": 2,
          "Đôi": 1,
          "say": "Phải 2"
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
            "actor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "A": 0,
          "B": 0,
          "Đôi": 1,
          "say": "Đều"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      335,
      130,
      140,
      145
    ]
  }
});
