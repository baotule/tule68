makeLesson("S088", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Lớp",
        0
      ],
      [
        "set",
        "Màu",
        2
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Báo",
        "Cam"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -125,
        10
      ],
      [
        "wear",
        "Một"
      ],
      [
        "show"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        10
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        125,
        10
      ],
      [
        "wear",
        "Ba"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        [
          "+",
          2,
          [
            "round",
            [
              "/",
              [
                "pos"
              ],
              125
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          [
            "var",
            "Màu"
          ]
        ],
        [
          [
            "hide"
          ],
          [
            "add",
            "Lớp",
            1
          ],
          [
            "push",
            [
              "var",
              "Chọn"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Lớp"
              ],
              1
            ],
            [
              [
                "set",
                "Màu",
                3
              ],
              [
                "set",
                "Báo",
                "Tím"
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Lớp"
                  ],
                  2
                ],
                [
                  [
                    "set",
                    "Màu",
                    1
                  ],
                  [
                    "set",
                    "Báo",
                    "Xanh"
                  ]
                ],
                [
                  [
                    "set",
                    "Màu",
                    0
                  ],
                  [
                    "set",
                    "Báo",
                    "Đã mở"
                  ],
                  [
                    "send",
                    "Kho"
                  ]
                ]
              ]
            ]
          ]
        ],
        [
          [
            "add",
            "Sai",
            1
          ]
        ]
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "hide"
      ]
    ],
    [
      4,
      [
        "receive",
        "Kho"
      ],
      [
        "show"
      ]
    ],
    [
      1,
      [
        "receive",
        "Kho"
      ],
      [
        "say",
        "Cam → tím → xanh: đủ manh mối"
      ]
    ]
  ],
  "vars": [
    "Lớp",
    "Màu",
    "Chọn",
    "Sai",
    "Báo"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          [
            "var",
            "Màu"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lớp": 3,
    "Sai": 0,
    "Màu": 0,
    "list": "2,3,1",
    "fifthVisible": 1,
    "say": "Cam → tím → xanh: đủ manh mối"
  },
  "hint": "Đổi thứ tự: Thử tím → xanh → cam, sửa manh mối.",
  "positions": [
    [
      -155,
      -70
    ],
    [
      155,
      -70
    ],
    [
      0,
      110
    ],
    [
      -125,
      10
    ],
    [
      0,
      -95
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    28,
    70,
    85,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba lớp đá xanh, cam, tím từ trái sang phải. Phao báo màu cần tìm. Chạm đúng lớp thì lớp biến mất và hiện manh mối màu kế tiếp; chạm nhầm không mở. Khi đủ ba, kỷ vật hiện và Rùa giải thích. Cờ xanh dựng lại.",
    "call": "Hiện kỷ vật cùng lời giải",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              10
            ],
            "name": "Lớp đá"
          },
          {
            "point": [
              125,
              10
            ],
            "name": "Lớp đá"
          },
          {
            "point": [
              -125,
              10
            ],
            "name": "Lớp đá"
          }
        ],
        "expect": {
          "Lớp": 3,
          "Sai": 0,
          "Màu": 0,
          "list": "2,3,1",
          "fifthVisible": 1,
          "say": "Cam → tím → xanh: đủ manh mối"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -125,
              10
            ],
            "name": "Lớp đá"
          }
        ],
        "expect": {
          "Lớp": 0,
          "Sai": 1,
          "Màu": 2,
          "fifthVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              10
            ],
            "name": "Lớp đá"
          },
          {
            "point": [
              -125,
              10
            ],
            "name": "Lớp đá"
          }
        ],
        "expect": {
          "Lớp": 1,
          "Sai": 1,
          "Màu": 3,
          "list": "2",
          "fifthVisible": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      8,
      140,
      96
    ]
  },
  "printCompact": true
});
